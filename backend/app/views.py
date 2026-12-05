from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from .models import Student, Course, Attendance, Mark
from .serializers import ( StudentSerializer, CourseSerializer, AttendanceSerializer, MarkSerializer,)

class StudentListCreateAPIView(APIView):
    parser_classes = (MultiPartParser, FormParser, JSONParser)
    authentication_classes = []
    permission_classes = []

    def get(self, request):
        search = request.query_params.get('search', '').strip()
        queryset = Student.objects.all().order_by('id')
        if search:
            queryset = (
                queryset.filter(name__icontains=search) |
                queryset.filter(student_id__icontains=search) |
                queryset.filter(course__icontains=search)
            )
        serializer = StudentSerializer(queryset, many=True, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = StudentSerializer(data=request.data, context={'request': request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class StudentDetailAPIView(APIView):
    parser_classes = (MultiPartParser, FormParser, JSONParser)
    authentication_classes = []
    permission_classes = []

    def get_object(self, id):
        try:
            return Student.objects.get(id=id)
        except Student.DoesNotExist:
            return None

    def get(self, request, id):
        student = self.get_object(id)
        if not student:
            return Response({"error": "Student not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = StudentSerializer(student, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, id):
        student = self.get_object(id)
        if not student:
            return Response({"error": "Student not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = StudentSerializer(student, data=request.data, partial=True, context={'request': request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, id):
        student = self.get_object(id)
        if not student:
            return Response({"error": "Student not found"}, status=status.HTTP_404_NOT_FOUND)
        student.delete()
        return Response({"message": f"Student {id} successfully deleted"}, status=status.HTTP_200_OK)


class CourseListCreateAPIView(APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request):
        serializer = CourseSerializer(Course.objects.all(), many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = CourseSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class CourseDetailAPIView(APIView):
    authentication_classes = []
    permission_classes = []

    def put(self, request, id):
        try:
            course = Course.objects.get(id=id)
        except Course.DoesNotExist:
            return Response({"error": "Course not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = CourseSerializer(course, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, id):
        try:
            course = Course.objects.get(id=id)
        except Course.DoesNotExist:
            return Response({"error": "Course not found"}, status=status.HTTP_404_NOT_FOUND)
        course.delete()
        return Response({"message": "Course deleted"}, status=status.HTTP_200_OK)


class AttendanceListCreateAPIView(APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request):
        course = request.query_params.get('course', '').strip()
        month = request.query_params.get('month', '').strip()
        qs = Attendance.objects.all()
        if course:
            qs = qs.filter(course=course)
        if month:
            qs = qs.filter(month__icontains=month)
        return Response(AttendanceSerializer(qs, many=True).data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = AttendanceSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AttendanceDetailAPIView(APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request, id):
        try:
            record = Attendance.objects.get(id=id)
        except Attendance.DoesNotExist:
            return Response({"error": "Attendance record not found"}, status=status.HTTP_404_NOT_FOUND)
        return Response(AttendanceSerializer(record).data, status=status.HTTP_200_OK)

    def put(self, request, id):
        try:
            record = Attendance.objects.get(id=id)
        except Attendance.DoesNotExist:
            return Response({"error": "Attendance record not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = AttendanceSerializer(record, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, id):
        try:
            record = Attendance.objects.get(id=id)
        except Attendance.DoesNotExist:
            return Response({"error": "Attendance record not found"}, status=status.HTTP_404_NOT_FOUND)
        record.delete()
        return Response({"message": "Attendance deleted"}, status=status.HTTP_200_OK)


class MarkListCreateAPIView(APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request):
        course = request.query_params.get('course', '').strip()
        semester = request.query_params.get('semester', '').strip()
        qs = Mark.objects.all()
        if course:
            qs = qs.filter(course=course)
        if semester:
            qs = qs.filter(semester=semester)
        return Response(MarkSerializer(qs, many=True).data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = MarkSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class MarkDetailAPIView(APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request, id):
        try:
            mark = Mark.objects.get(id=id)
        except Mark.DoesNotExist:
            return Response({"error": "Mark record not found"}, status=status.HTTP_404_NOT_FOUND)
        return Response(MarkSerializer(mark).data, status=status.HTTP_200_OK)

    def put(self, request, id):
        try:
            mark = Mark.objects.get(id=id)
        except Mark.DoesNotExist:
            return Response({"error": "Mark record not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = MarkSerializer(mark, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, id):
        try:
            mark = Mark.objects.get(id=id)
        except Mark.DoesNotExist:
            return Response({"error": "Mark record not found"}, status=status.HTTP_404_NOT_FOUND)
        mark.delete()
        return Response({"message": "Mark deleted"}, status=status.HTTP_200_OK)

class DashboardStatsAPIView(APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request):
        total_students = Student.objects.count()
        total_courses = Course.objects.count()
        total_attendance = Attendance.objects.count()
        present_count = Attendance.objects.filter(status='Present').count()
        attendance_pct = round((present_count / total_attendance) * 100) if total_attendance else 0

        marks_qs = Mark.objects.all()
        avg_marks = round(sum(m.marks for m in marks_qs) / marks_qs.count()) if marks_qs.exists() else 0

        return Response({
            "total_students": total_students,
            "total_courses": total_courses,
            "attendance_pct": f"{attendance_pct}%",
            "results_pct": f"{avg_marks}%",
        }, status=status.HTTP_200_OK)
