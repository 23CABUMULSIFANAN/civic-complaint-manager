from django.urls import path
from . import views

urlpatterns = [
    path("create/", views.create_complaint, name="create-complaint"),
    path("my_complaints/", views.my_complaints, name="my-complaints"),
    path("<int:pk>/",views.complaint_detail ,name ="complaint_detail"),
    path("complaint_choices/",views.complaint_choices,name="complaint_choices")
]
