from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import RegisterView, UserListView, MyTokenObtainPairView

urlpatterns = [
    path('signup/', RegisterView.as_view()),
    path('login/', MyTokenObtainPairView.as_view()),
    path('token/refresh/', TokenRefreshView.as_view()),
    path('', UserListView.as_view()),
]