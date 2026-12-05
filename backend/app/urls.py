from django.urls import path
from .views import ( StudentListCreateAPIView, StudentDetailAPIView, CourseListCreateAPIView, CourseDetailAPIView, AttendanceListCreateAPIView,  AttendanceDetailAPIView, MarkListCreateAPIView, MarkDetailAPIView,  DashboardStatsAPIView,)

urlpatterns = [
    path('dashboard/stats/', DashboardStatsAPIView.as_view(), name='dashboard-stats'),
    path('students/', StudentListCreateAPIView.as_view(), name='student-list-create'),
    path('students/<int:id>/', StudentDetailAPIView.as_view(), name='student-detail'),
    path('courses/', CourseListCreateAPIView.as_view(), name='course-list-create'),
    path('courses/<int:id>/', CourseDetailAPIView.as_view(), name='course-detail'),
    path('attendance/', AttendanceListCreateAPIView.as_view(), name='attendance-list'),
    path('attendance/<int:id>/', AttendanceDetailAPIView.as_view(), name='attendance-detail'),
    path('marks/', MarkListCreateAPIView.as_view(), name='marks-list'),
    path('marks/<int:id>/', MarkDetailAPIView.as_view(), name='marks-detail'),
]
