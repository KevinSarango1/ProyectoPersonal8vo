from rest_framework import serializers
from apps.tasks.models import Task

class TaskSerializer(serializers.ModelSerializer):
    """
    Serializador para el modelo Task
    """
    class Meta:
        model = Task
        fields = ['id', 'title', 'description', 'completed', 'status', 'due_date', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
