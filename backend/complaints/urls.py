from django.urls import path
from . import views

urlpatterns = [
    path('create/', views.create_complaint),
    path('my_complaints/',views.my_complaints)
]