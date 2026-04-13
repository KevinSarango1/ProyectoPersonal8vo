from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from apps.tasks.models import Task
from apps.tasks.serializers import TaskSerializer

class TaskViewSet(viewsets.ModelViewSet):
    """
    ViewSet para gestionar tareas
    CRUD completo + filtros + búsqueda
    """
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'completed']
    search_fields = ['title', 'description']
    ordering_fields = ['created_at', 'due_date']
    
    def get_queryset(self):
        """
        Retorna solo las tareas del usuario autenticado
        """
        return Task.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        """
        Asigna automáticamente el usuario al crear una tarea
        """
        serializer.save(user=self.request.user)
    
    def perform_update(self, serializer):
        """
        Asegura que el usuario no pueda cambiar el propietario de la tarea
        """
        serializer.save(user=self.request.user)
    
    @action(detail=True, methods=['post'])
    def toggle_complete(self, request, pk=None):
        """
        Cambia el estado completed de una tarea
        """
        task = self.get_object()
        task.completed = not task.completed
        task.status = 'completed' if task.completed else task.status
        task.save()
        serializer = self.get_serializer(task)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """
        Retorna estadísticas de tareas del usuario
        """
        tasks = self.get_queryset()
        return Response({
            'total': tasks.count(),
            'completed': tasks.filter(completed=True).count(),
            'pending': tasks.filter(status='pending').count(),
            'in_progress': tasks.filter(status='in_progress').count(),
        })
    
    @action(detail=False, methods=['get'])
    def my_tasks(self, request):
        """
        Lista las tareas del usuario autenticado
        """
        queryset = self.filter_queryset(self.get_queryset())
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)
