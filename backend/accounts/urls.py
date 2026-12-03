
from django.urls import path
from . import views
urlpatterns = [
   path("register/",views.register,name="register"),
   path("login/", views.custom_login, name="login"),
   path("my-profile/",views.my_profile, name="my-profile"),
   path("citizen_dashboard/",views.citizen_dashboard,name ="citizen_dashboard")
]
