from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse

def api_root(request):
    return JsonResponse({
        "message": "🚀 To-Do Pro API",
        "version": "1.0.0",
        "endpoints": {
            "admin": "/admin/",
            "users": "/api/users/",
            "tasks": "/api/tasks/",
            "login": "/api/users/login/",
            "token_refresh": "/api/users/token/refresh/"
        }
    })

urlpatterns = [
    path('', api_root, name='api_root'),
    path('admin/', admin.site.urls),
    path('api/users/', include('apps.users.urls')),
    path('api/tasks/', include('apps.tasks.urls')),
]
