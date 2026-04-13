#!/usr/bin/env python
"""
Script para probar el endpoint de login
"""
import requests
import json

BASE_URL = "http://localhost:8000/api"

print("🧪 Probando endpoint de login...")
print(f"POST {BASE_URL}/users/login/")

try:
    response = requests.post(
        f"{BASE_URL}/users/login/",
        json={"username": "admin", "password": "admin123"},
        headers={"Content-Type": "application/json"}
    )
    
    print(f"\n✅ Status Code: {response.status_code}")
    print(f"Response Headers: {dict(response.headers)}")
    print(f"\n📦 Response Body:")
    print(json.dumps(response.json(), indent=2))
    
    if response.status_code == 200:
        data = response.json()
        if 'access' in data:
            print("\n✅ ¡LOGIN EXITOSO!")
            print(f"Access Token: {data['access'][:50]}...")
            print(f"Refresh Token: {data['refresh'][:50]}...")
        else:
            print("\n⚠️ Respuesta exitosa pero sin tokens")
    else:
        print(f"\n❌ Error: {response.status_code}")
        
except Exception as e:
    print(f"\n❌ Error de conexión: {e}")
    print("\n💡 Verifica que:")
    print("   1. Django server está corriendo (http://localhost:8000/)")
    print("   2. PostgreSQL está corriendo")
    print("   3. El usuario 'admin' existe en la BD")
