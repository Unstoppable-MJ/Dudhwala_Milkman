from django.urls import path
from .views import CurrentUserView, RegisterView

urlpatterns = [
    path("me/", CurrentUserView.as_view()),
    path("register/", RegisterView.as_view()),
]