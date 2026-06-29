import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import {
  LayoutDashboard,
  BookOpen,
  Mail,
  Settings,
  LogOut,
  Plus,
  Edit2,
  Trash2,
  Search,
  Eye,
  X,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  FileText,
  MessageSquare,
  Star,
  Users
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [courses, setCourses] = useState([]);
  const [requests, setRequests] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Modals state
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [viewRequestModalOpen, setViewRequestModalOpen] = useState(false);
  const [testimonialModalOpen, setTestimonialModalOpen] = useState(false);
  const [teacherModalOpen, setTeacherModalOpen] = useState(false);

  // Selected items for viewing/editing
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  // Search states
  const [courseSearch, setCourseSearch] = useState('');
  const [requestSearch, setRequestSearch] = useState('');
  const [testimonialSearch, setTestimonialSearch] = useState('');
  const [teacherSearch, setTeacherSearch] = useState('');

  // Testimonial Form State
  const [testimonialForm, setTestimonialForm] = useState({
    name: '',
    role: '',
    content: '',
    rating: 5
  });

  // Teacher Form State
  const [teacherForm, setTeacherForm] = useState({
    name: '',
    subject: '',
    description: '',
    image_url: '',
    bg_color: 'bg-primary-600',
    gender: 'male',
    order_index: 0
  });
  const [teacherImageUploading, setTeacherImageUploading] = useState(false);

  // Course Form State
  const [courseForm, setCourseForm] = useState({
    title: '',
    slug: '',
    description: '',
    icon: 'BookOpen',
    isQuran: true,
    features: ['']
  });

  // Settings form state
  const [settingsForm, setSettingsForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const navigate = useNavigate();
  const token = localStorage.getItem('adminToken');

  // Predefined popular Lucide icons for dropdown
  const availableIcons = [
    'BookOpen', 'Star', 'Award', 'Layers', 'Code', 'Calculator',
    'TestTube', 'Heart', 'Mic', 'Moon', 'Scroll', 'Globe',
    'BookMarked', 'GraduationCap', 'Sparkles', 'Flame', 'Feather'
  ];

  // Check auth and load initial data
  useEffect(() => {
    if (!token) {
      navigate('/admin/login');
      return;
    }

    // Verify token with backend
    fetch('http://localhost:5000/api/auth/verify', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (!res.ok) {
          throw new Error('Session expired');
        }
        return res.json();
      })
      .then(() => {
        fetchData();
      })
      .catch(err => {
        console.error('Session verification failed:', err);
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        navigate('/admin/login');
      });
  }, [token, navigate]);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      // Fetch Courses
      const coursesRes = await fetch('http://localhost:5000/api/courses');
      const coursesData = await coursesRes.json();

      // Fetch Contact Requests
      const requestsRes = await fetch('http://localhost:5000/api/contact', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const requestsData = await requestsRes.json();

      // Fetch Testimonials
      const testimonialsRes = await fetch('http://localhost:5000/api/testimonials');
      const testimonialsData = await testimonialsRes.json();

      // Fetch Teachers
      const teachersRes = await fetch('http://localhost:5000/api/teachers');
      const teachersData = await teachersRes.json();

      if (coursesData.success) setCourses(coursesData.data);
      if (requestsData.success) setRequests(requestsData.data);
      if (testimonialsData.success) setTestimonials(testimonialsData.data);
      if (teachersData.success) setTeachers(teachersData.data);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to fetch data from the server. Check backend status.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };

  // Helper to resolve icon components dynamically
  const renderIcon = (iconName, size = 20, className = '') => {
    const IconComponent = Icons[iconName] || Icons.BookOpen;
    return <IconComponent size={size} className={className} />;
  };

  // Course handlers
  const openNewCourseModal = () => {
    setSelectedCourse(null);
    setCourseForm({
      title: '',
      slug: '',
      description: '',
      icon: 'BookOpen',
      isQuran: true,
      features: ['']
    });
    setError('');
    setSuccess('');
    setCourseModalOpen(true);
  };

  const openEditCourseModal = (course) => {
    setSelectedCourse(course);
    setCourseForm({
      title: course.title,
      slug: course.slug,
      description: course.description,
      icon: course.icon,
      isQuran: course.isQuran,
      features: course.features.length > 0 ? [...course.features] : ['']
    });
    setError('');
    setSuccess('');
    setCourseModalOpen(true);
  };

  const handleCourseFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;

    setCourseForm(prev => {
      const updated = { ...prev, [name]: val };
      // Auto-generate slug from title for new courses
      if (name === 'title' && !selectedCourse) {
        updated.slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      }
      return updated;
    });
  };

  const handleFeatureChange = (index, value) => {
    const updatedFeatures = [...courseForm.features];
    updatedFeatures[index] = value;
    setCourseForm(prev => ({ ...prev, features: updatedFeatures }));
  };

  const addFeatureField = () => {
    setCourseForm(prev => ({ ...prev, features: [...prev.features, ''] }));
  };

  const removeFeatureField = (index) => {
    if (courseForm.features.length > 1) {
      const updated = courseForm.features.filter((_, i) => i !== index);
      setCourseForm(prev => ({ ...prev, features: updated }));
    }
  };

  const handleSaveCourse = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Filter empty features
    const cleanFeatures = courseForm.features.filter(f => f.trim() !== '');

    const payload = {
      ...courseForm,
      features: cleanFeatures
    };

    const url = selectedCourse
      ? `http://localhost:5000/api/courses/${selectedCourse.id}`
      : 'http://localhost:5000/api/courses';

    const method = selectedCourse ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(selectedCourse ? 'Course updated successfully!' : 'Course created successfully!');
        fetchData();
        setTimeout(() => {
          setCourseModalOpen(false);
        }, 1500);
      } else {
        setError(data.message || 'Error processing request.');
      }
    } catch (err) {
      console.error('Error saving course:', err);
      setError('Could not connect to server.');
    }
  };

  const handleDeleteCourse = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete the course "${title}"?`)) return;

    setError('');
    setSuccess('');
    try {
      const response = await fetch(`http://localhost:5000/api/courses/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess('Course deleted successfully.');
        fetchData();
      } else {
        setError(data.message || 'Failed to delete course.');
      }
    } catch (err) {
      console.error('Error deleting course:', err);
      setError('Connection error.');
    }
  };

  // Demo Request handlers
  const handleViewRequest = async (request) => {
    setSelectedRequest(request);
    setViewRequestModalOpen(true);
    if (!request.is_read) {
      try {
        const response = await fetch(`http://localhost:5000/api/contact/${request.id}/read`, {
          method: 'PATCH',
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.ok) {
          setRequests(prev => prev.map(r => r.id === request.id ? { ...r, is_read: 1 } : r));
        }
      } catch (err) {
        console.error('Failed to mark request as read:', err);
      }
    }
  };

  // Teacher handlers
  const openNewTeacherModal = () => {
    setSelectedTeacher(null);
    setTeacherForm({ name: '', subject: '', description: '', image_url: '', bg_color: 'bg-primary-600', gender: 'male', order_index: 0 });
    setTeacherImageUploading(false);
    setError('');
    setSuccess('');
    setTeacherModalOpen(true);
  };

  const openEditTeacherModal = (t) => {
    setSelectedTeacher(t);
    setTeacherForm({ name: t.name, subject: t.subject, description: t.description || '', image_url: t.image_url || '', bg_color: t.bg_color || 'bg-primary-600', gender: t.gender || 'male', order_index: t.order_index || 0 });
    setTeacherImageUploading(false);
    setError('');
    setSuccess('');
    setTeacherModalOpen(true);
  };

  const handleSaveTeacher = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const url = selectedTeacher ? `http://localhost:5000/api/teachers/${selectedTeacher.id}` : 'http://localhost:5000/api/teachers';
    const method = selectedTeacher ? 'PUT' : 'POST';
    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(teacherForm)
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess(selectedTeacher ? 'Teacher updated!' : 'Teacher added!');
        fetchData();
        setTimeout(() => setTeacherModalOpen(false), 1500);
      } else {
        setError(data.message || 'Error processing request.');
      }
    } catch (err) {
      setError('Could not connect to server.');
    }
  };

  const handleDeleteTeacher = async (id) => {
    if (!window.confirm('Delete this teacher?')) return;
    setError('');
    setSuccess('');
    try {
      const response = await fetch(`http://localhost:5000/api/teachers/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess('Teacher deleted.');
        fetchData();
      } else {
        setError(data.message || 'Failed to delete.');
      }
    } catch (err) {
      setError('Connection error.');
    }
  };

  const handleDeleteRequest = async (id) => {
    if (!window.confirm('Are you sure you want to delete this contact submission?')) return;

    setError('');
    setSuccess('');
    try {
      const response = await fetch(`http://localhost:5000/api/contact/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess('Demo request deleted.');
        fetchData();
      } else {
        setError(data.message || 'Failed to delete request.');
      }
    } catch (err) {
      console.error('Error deleting request:', err);
      setError('Connection error.');
    }
  };

  // Settings Change Password handler
  const handleSettingsSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (settingsForm.newPassword !== settingsForm.confirmPassword) {
      setError('New passwords do not match.');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          oldPassword: settingsForm.oldPassword,
          newPassword: settingsForm.newPassword
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess('Password updated successfully!');
        setSettingsForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        setError(data.message || 'Failed to change password.');
      }
    } catch (err) {
      console.error('Password change error:', err);
      setError('Connection error.');
    }
  };

  // Testimonials handlers
  const openNewTestimonialModal = () => {
    setSelectedTestimonial(null);
    setTestimonialForm({ name: '', role: '', content: '', rating: 5 });
    setError('');
    setSuccess('');
    setTestimonialModalOpen(true);
  };

  const openEditTestimonialModal = (t) => {
    setSelectedTestimonial(t);
    setTestimonialForm({ name: t.name, role: t.role, content: t.content, rating: t.rating });
    setError('');
    setSuccess('');
    setTestimonialModalOpen(true);
  };

  const handleSaveTestimonial = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const url = selectedTestimonial
      ? `http://localhost:5000/api/testimonials/${selectedTestimonial.id}`
      : 'http://localhost:5000/api/testimonials';
    const method = selectedTestimonial ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(testimonialForm)
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(selectedTestimonial ? 'Testimonial updated!' : 'Testimonial added!');
        fetchData();
        setTimeout(() => setTestimonialModalOpen(false), 1500);
      } else {
        setError(data.message || 'Error processing request.');
      }
    } catch (err) {
      setError('Could not connect to server.');
    }
  };

  const handleDeleteTestimonial = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    setError('');
    setSuccess('');
    try {
      const response = await fetch(`http://localhost:5000/api/testimonials/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess('Testimonial deleted.');
        fetchData();
      } else {
        setError(data.message || 'Failed to delete.');
      }
    } catch (err) {
      setError('Connection error.');
    }
  };

  // Filtering
  const filteredCourses = courses.filter(c =>
    c.title.toLowerCase().includes(courseSearch.toLowerCase()) ||
    c.slug.toLowerCase().includes(courseSearch.toLowerCase())
  );

  const filteredRequests = requests.filter(r =>
    r.name.toLowerCase().includes(requestSearch.toLowerCase()) ||
    r.email.toLowerCase().includes(requestSearch.toLowerCase()) ||
    r.phone.includes(requestSearch) ||
    r.subject.toLowerCase().includes(requestSearch.toLowerCase())
  );

  const filteredTestimonials = testimonials.filter(t =>
    t.name.toLowerCase().includes(testimonialSearch.toLowerCase()) ||
    t.role.toLowerCase().includes(testimonialSearch.toLowerCase())
  );

  const filteredTeachers = teachers.filter(t =>
    t.name.toLowerCase().includes(teacherSearch.toLowerCase()) ||
    t.subject.toLowerCase().includes(teacherSearch.toLowerCase())
  );

  const unreadCount = requests.filter(r => !r.is_read).length;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-gray-800 flex items-center space-x-3">
          <div className="bg-primary-600 p-2 rounded-lg text-white">
            <BookOpen size={20} />
          </div>
          <div>
            <h1 className="font-heading font-bold text-lg leading-tight">MyTutorHelp</h1>
            <span className="text-xs text-gray-400">Admin Control Panel</span>
          </div>
        </div>

        <nav className="flex-grow p-4 space-y-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'overview' ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
          >
            <LayoutDashboard size={18} />
            <span>Overview</span>
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'courses' ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
          >
            <BookOpen size={18} />
            <span>Courses</span>
          </button>
          <button
            onClick={() => setActiveTab('testimonials')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'testimonials' ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
          >
            <MessageSquare size={18} />
            <span>Testimonials</span>
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'requests' ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
          >
            <Mail size={18} />
            <span>Demo Requests</span>
            {unreadCount > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full animate-pulse font-bold">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('teachers')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'teachers' ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
          >
            <Users size={18} />
            <span>Teachers</span>
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'settings' ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold text-red-400 hover:bg-red-950/30 hover:text-red-300 transition-all"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <main className="flex-grow flex flex-col min-w-0 overflow-y-auto h-screen p-8">
        {/* Banner Alert Messages */}
        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg flex items-center text-red-700 text-sm">
            <AlertCircle size={18} className="mr-2" />
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg flex items-center text-green-700 text-sm">
            <CheckCircle size={18} className="mr-2" />
            {success}
          </div>
        )}

        {loading ? (
          <div className="flex-grow flex items-center justify-center flex-col space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            <p className="text-gray-600 text-sm">Loading dashboard data...</p>
          </div>
        ) : (
          <>
            {/* VIEW: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-3xl font-heading font-bold text-gray-900">Welcome, Admin</h2>
                  <span className="text-sm text-gray-500">{new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>

                {/* Stat Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="bg-primary-50 p-4 rounded-xl text-primary-600">
                      <BookOpen size={24} />
                    </div>
                    <div>
                      <span className="text-sm text-gray-500 block">Total Courses</span>
                      <strong className="text-2xl font-bold text-gray-900">{courses.length}</strong>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="bg-amber-50 p-4 rounded-xl text-amber-600">
                      <BookOpen size={24} />
                    </div>
                    <div>
                      <span className="text-sm text-gray-500 block">Quran Courses</span>
                      <strong className="text-2xl font-bold text-gray-900">{courses.filter(c => c.isQuran).length}</strong>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="bg-indigo-50 p-4 rounded-xl text-indigo-600">
                      <BookOpen size={24} />
                    </div>
                    <div>
                      <span className="text-sm text-gray-500 block">Academic Courses</span>
                      <strong className="text-2xl font-bold text-gray-900">{courses.filter(c => !c.isQuran).length}</strong>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="bg-emerald-50 p-4 rounded-xl text-emerald-600">
                      <Mail size={24} />
                    </div>
                    <div>
                      <span className="text-sm text-gray-500 block">Demo Requests</span>
                      <strong className="text-2xl font-bold text-gray-900">{requests.length}</strong>
                    </div>
                  </div>
                </div>

                {/* Overview split list */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Recent Requests */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center justify-between">
                      <span>Recent Demo Requests</span>
                      <button onClick={() => setActiveTab('requests')} className="text-xs text-primary-600 font-semibold hover:underline">View All</button>
                    </h3>
                    <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto pr-1">
                      {requests.length === 0 ? (
                        <p className="text-sm text-gray-500 py-4 text-center">No demo requests received yet.</p>
                      ) : (
                        requests.slice(0, 5).map(req => (
                          <div key={req.id} className="py-3 flex justify-between items-center">
                            <div>
                              <strong className="text-sm font-semibold text-gray-900 block">{req.name}</strong>
                              <span className="text-xs text-gray-500">{req.subject} • {new Date(req.created_at).toLocaleDateString()}</span>
                            </div>
                            <button
                              onClick={() => handleViewRequest(req)}
                              className="text-gray-400 hover:text-primary-600 transition-colors"
                            >
                              <Eye size={18} />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Quick System Info */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Shortcuts</h3>
                      <div className="space-y-3">
                        <button
                          onClick={openNewCourseModal}
                          className="w-full flex items-center space-x-3 p-3 rounded-lg border border-dashed border-gray-200 hover:border-primary-500 hover:bg-primary-50/20 text-gray-700 hover:text-primary-700 text-sm font-semibold transition-all"
                        >
                          <Plus size={18} />
                          <span>Add New Course</span>
                        </button>
                        <button
                          onClick={() => setActiveTab('settings')}
                          className="w-full flex items-center space-x-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 text-gray-700 text-sm font-semibold transition-all"
                        >
                          <Settings size={18} />
                          <span>Change Access Password</span>
                        </button>
                      </div>
                    </div>

                    <div className="mt-8 bg-gray-50 p-4 rounded-xl border border-gray-100 text-xs text-gray-500 space-y-1">
                      <strong>Security Tip:</strong>
                      <p>Avoid leaving default admin passwords active on live servers. Make sure your `.env` contains a strong JWT secret token.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW: COURSES */}
            {activeTab === 'courses' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-3xl font-heading font-bold text-gray-900">Manage Courses</h2>
                    <p className="text-sm text-gray-600">Create, update, and delete website courses</p>
                  </div>
                  <button
                    onClick={openNewCourseModal}
                    className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md shadow-primary-600/25 transition-all text-sm"
                  >
                    <Plus size={16} />
                    <span>Add New Course</span>
                  </button>
                </div>

                {/* Filter and Table Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-4 border-b border-gray-100 flex items-center">
                    <div className="relative flex-grow max-w-md">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <Search size={18} />
                      </div>
                      <input
                        type="text"
                        placeholder="Search courses by title or slug..."
                        value={courseSearch}
                        onChange={(e) => setCourseSearch(e.target.value)}
                        className="pl-10 block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-gray-600">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-xs font-bold tracking-wider border-b border-gray-100">
                          <th className="px-6 py-4">Icon</th>
                          <th className="px-6 py-4">Title</th>
                          <th className="px-6 py-4">Slug</th>
                          <th className="px-6 py-4">Type</th>
                          <th className="px-6 py-4">Features count</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {filteredCourses.length === 0 ? (
                          <tr>
                            <td colSpan="6" className="text-center py-8 text-gray-500">No courses match this criteria.</td>
                          </tr>
                        ) : (
                          filteredCourses.map(course => (
                            <tr key={course.id} className="hover:bg-gray-50/50">
                              <td className="px-6 py-4">
                                <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${course.isQuran ? 'bg-primary-50 text-primary-600' : 'bg-secondary-50 text-secondary-600'
                                  }`}>
                                  {renderIcon(course.icon, 20)}
                                </div>
                              </td>
                              <td className="px-6 py-4 font-semibold text-gray-900">{course.title}</td>
                              <td className="px-6 py-4 text-xs font-mono">{course.slug}</td>
                              <td className="px-6 py-4">
                                <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${course.isQuran
                                    ? 'bg-amber-50 text-amber-700 border border-amber-100'
                                    : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                                  }`}>
                                  {course.isQuran ? 'Quranic' : 'Academic'}
                                </span>
                              </td>
                              <td className="px-6 py-4 font-mono">{course.features ? course.features.length : 0}</td>
                              <td className="px-6 py-4 text-right space-x-2">
                                <button
                                  onClick={() => openEditCourseModal(course)}
                                  className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
                                  title="Edit"
                                >
                                  <Edit2 size={16} />
                                </button>
                                <button
                                  onClick={() => handleDeleteCourse(course.id, course.title)}
                                  className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                  title="Delete"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW: DEMO REQUESTS */}
            {activeTab === 'requests' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-heading font-bold text-gray-900">Demo Requests</h2>
                  <p className="text-sm text-gray-600">View and respond to client demo requests from the contact forms</p>
                </div>

                {/* Filter and Table Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-4 border-b border-gray-100 flex items-center">
                    <div className="relative flex-grow max-w-md">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <Search size={18} />
                      </div>
                      <input
                        type="text"
                        placeholder="Search by name, email, subject, or phone..."
                        value={requestSearch}
                        onChange={(e) => setRequestSearch(e.target.value)}
                        className="pl-10 block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-gray-600">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-xs font-bold tracking-wider border-b border-gray-100">
                          <th className="px-6 py-4">Date</th>
                          <th className="px-6 py-4">Name</th>
                          <th className="px-6 py-4">Email</th>
                          <th className="px-6 py-4">Phone</th>
                          <th className="px-6 py-4">Selected Subject</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {filteredRequests.length === 0 ? (
                          <tr>
                            <td colSpan="6" className="text-center py-8 text-gray-500">No requests found.</td>
                          </tr>
                        ) : (
                          filteredRequests.map(req => (
                            <tr key={req.id} className="hover:bg-gray-50/50">
                              <td className="px-6 py-4 whitespace-nowrap">{new Date(req.created_at).toLocaleString()}</td>
                              <td className="px-6 py-4 font-semibold text-gray-900">{req.name}</td>
                              <td className="px-6 py-4 font-mono text-xs">{req.email}</td>
                              <td className="px-6 py-4">{req.phone}</td>
                              <td className="px-6 py-4">{req.subject}</td>
                              <td className="px-6 py-4 text-right space-x-2">
                                <button
                                  onClick={() => handleViewRequest(req)}
                                  className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
                                  title="View message details"
                                >
                                  <Eye size={16} />
                                </button>
                                <button
                                  onClick={() => handleDeleteRequest(req.id)}
                                  className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                  title="Delete submission"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW: SETTINGS */}
            {activeTab === 'settings' && (
              <div className="space-y-6 max-w-xl">
                <div>
                  <h2 className="text-3xl font-heading font-bold text-gray-900">Admin Settings</h2>
                  <p className="text-sm text-gray-600">Modify portal configuration and passwords</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                    <Settings size={20} className="mr-2 text-primary-600" />
                    <span>Change Admin Password</span>
                  </h3>

                  <form onSubmit={handleSettingsSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="oldPassword">
                        Current Password
                      </label>
                      <input
                        id="oldPassword"
                        type="password"
                        required
                        value={settingsForm.oldPassword}
                        onChange={(e) => setSettingsForm({ ...settingsForm, oldPassword: e.target.value })}
                        className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Enter current password"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="newPassword">
                        New Password
                      </label>
                      <input
                        id="newPassword"
                        type="password"
                        required
                        value={settingsForm.newPassword}
                        onChange={(e) => setSettingsForm({ ...settingsForm, newPassword: e.target.value })}
                        className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Enter new password"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="confirmPassword">
                        Confirm New Password
                      </label>
                      <input
                        id="confirmPassword"
                        type="password"
                        required
                        value={settingsForm.confirmPassword}
                        onChange={(e) => setSettingsForm({ ...settingsForm, confirmPassword: e.target.value })}
                        className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Confirm new password"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md shadow-primary-600/10 transition-all text-sm"
                      >
                        Update Password
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* VIEW: TESTIMONIALS */}
            {activeTab === 'testimonials' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-3xl font-heading font-bold text-gray-900">Testimonials</h2>
                    <p className="text-sm text-gray-600">Manage student and parent reviews displayed on the website</p>
                  </div>
                  <button
                    onClick={openNewTestimonialModal}
                    className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md shadow-primary-600/25 transition-all text-sm"
                  >
                    <Plus size={16} />
                    <span>Add Testimonial</span>
                  </button>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-4 border-b border-gray-100">
                    <div className="relative max-w-md">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <Search size={18} />
                      </div>
                      <input
                        type="text"
                        placeholder="Search by name or role..."
                        value={testimonialSearch}
                        onChange={(e) => setTestimonialSearch(e.target.value)}
                        className="pl-10 block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-gray-600">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-xs font-bold tracking-wider border-b border-gray-100">
                          <th className="px-6 py-4">Name</th>
                          <th className="px-6 py-4">Role</th>
                          <th className="px-6 py-4">Rating</th>
                          <th className="px-6 py-4">Message (Preview)</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {filteredTestimonials.length === 0 ? (
                          <tr>
                            <td colSpan="5" className="text-center py-8 text-gray-500">No testimonials found.</td>
                          </tr>
                        ) : (
                          filteredTestimonials.map(t => (
                            <tr key={t.id} className="hover:bg-gray-50/50">
                              <td className="px-6 py-4 font-semibold text-gray-900">{t.name}</td>
                              <td className="px-6 py-4 text-gray-500">{t.role}</td>
                              <td className="px-6 py-4">
                                <div className="flex gap-0.5">
                                  {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                                  ))}
                                </div>
                              </td>
                              <td className="px-6 py-4 text-gray-600 max-w-xs truncate">{t.content}</td>
                              <td className="px-6 py-4 text-right space-x-2">
                                <button
                                  onClick={() => openEditTestimonialModal(t)}
                                  className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
                                  title="Edit"
                                >
                                  <Edit2 size={16} />
                                </button>
                                <button
                                  onClick={() => handleDeleteTestimonial(t.id)}
                                  className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                  title="Delete"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW: TEACHERS */}
            {activeTab === 'teachers' && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div>
                    <h2 className="text-2xl font-heading font-bold text-gray-900">Manage Teachers</h2>
                    <p className="text-sm text-gray-500">Add, edit, or remove members of your teaching team.</p>
                  </div>
                  <button
                    onClick={openNewTeacherModal}
                    className="flex items-center space-x-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl shadow-md shadow-primary-600/10 hover:shadow-primary-600/20 transition-all text-sm font-semibold"
                  >
                    <Plus size={16} />
                    <span>Add Teacher</span>
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-gray-100 flex items-center">
                    <div className="relative flex-grow max-w-md">
                      <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                      <input
                        type="text"
                        value={teacherSearch}
                        onChange={(e) => setTeacherSearch(e.target.value)}
                        placeholder="Search teachers by name or subject..."
                        className="block w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-gray-50 text-gray-500 text-xs font-semibold uppercase tracking-wider border-b border-gray-100">
                          <th className="px-6 py-4">Image</th>
                          <th className="px-6 py-4">Name</th>
                          <th className="px-6 py-4">Subject</th>
                          <th className="px-6 py-4">Gender</th>
                          <th className="px-6 py-4">Order</th>
                          <th className="px-6 py-4">Description</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {filteredTeachers.length === 0 ? (
                          <tr>
                            <td colSpan="7" className="text-center py-8 text-gray-500">No teachers found.</td>
                          </tr>
                        ) : (
                          filteredTeachers.map(t => (
                            <tr key={t.id} className="hover:bg-gray-50/50">
                              <td className="px-6 py-4">
                                {t.image_url ? (
                                  <img
                                    src={t.image_url}
                                    alt={t.name}
                                    className="w-10 h-10 rounded-full object-cover shadow-sm border border-gray-100"
                                  />
                                ) : (
                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold uppercase shadow-sm ${t.bg_color || 'bg-primary-600'}`}>
                                    {t.name.charAt(0)}
                                  </div>
                                )}
                              </td>
                              <td className="px-6 py-4 font-semibold text-gray-900">{t.name}</td>
                              <td className="px-6 py-4 text-gray-500 font-semibold">{t.subject}</td>
                              <td className="px-6 py-4">
                                <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium capitalize ${t.gender === 'female' ? 'bg-pink-50 text-pink-700 border border-pink-100' : 'bg-blue-50 text-blue-700 border border-blue-100'}`}>
                                  {t.gender}
                                </span>
                              </td>
                              <td className="px-6 py-4 font-mono font-bold text-gray-800">{t.order_index}</td>
                              <td className="px-6 py-4 text-gray-600 max-w-xs truncate">{t.description}</td>
                              <td className="px-6 py-4 text-right space-x-2">
                                <button
                                  onClick={() => openEditTeacherModal(t)}
                                  className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
                                  title="Edit"
                                >
                                  <Edit2 size={16} />
                                </button>
                                <button
                                  onClick={() => handleDeleteTeacher(t.id)}
                                  className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                  title="Delete"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* MODAL: COURSE EDIT / CREATE */}
      {courseModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col border border-gray-100 overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                {selectedCourse ? `Edit Course: ${selectedCourse.title}` : 'Add New Course'}
              </h3>
              <button
                onClick={() => setCourseModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSaveCourse} className="flex-grow overflow-y-auto p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Course Title</label>
                  <input
                    type="text"
                    required
                    name="title"
                    value={courseForm.title}
                    onChange={handleCourseFormChange}
                    placeholder="e.g. Arabic Language"
                    className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Course Slug</label>
                  <input
                    type="text"
                    required
                    name="slug"
                    value={courseForm.slug}
                    onChange={handleCourseFormChange}
                    placeholder="e.g. arabic-language"
                    className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center pt-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isQuran"
                    name="isQuran"
                    checked={courseForm.isQuran}
                    onChange={handleCourseFormChange}
                    className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <label htmlFor="isQuran" className="text-sm font-medium text-gray-700">
                    This is a Quranic Course
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lucide Icon</label>
                  <div className="flex space-x-2">
                    <div className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center shrink-0 bg-gray-50 text-gray-600">
                      {renderIcon(courseForm.icon, 20)}
                    </div>
                    <select
                      name="icon"
                      value={courseForm.icon}
                      onChange={handleCourseFormChange}
                      className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      {availableIcons.map(ic => (
                        <option key={ic} value={ic}>{ic}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Course Description</label>
                <textarea
                  required
                  name="description"
                  value={courseForm.description}
                  onChange={handleCourseFormChange}
                  rows="3"
                  placeholder="Enter a compelling description for students..."
                  className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              {/* Features Field Editor */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-medium text-gray-700">Key Features / Curriculum Bullet Points</label>
                  <button
                    type="button"
                    onClick={addFeatureField}
                    className="text-xs text-primary-600 font-semibold flex items-center space-x-1 hover:text-primary-700"
                  >
                    <Plus size={14} />
                    <span>Add Item</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {courseForm.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={feature}
                        onChange={(e) => handleFeatureChange(idx, e.target.value)}
                        placeholder={`Feature bullet #${idx + 1}`}
                        className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      <button
                        type="button"
                        onClick={() => removeFeatureField(idx)}
                        disabled={courseForm.features.length <= 1}
                        className="p-2 text-gray-400 hover:text-red-500 disabled:opacity-30 disabled:hover:text-gray-400 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-gray-100 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setCourseModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg shadow-md shadow-primary-600/10 transition-all text-sm"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: VIEW REQUEST */}
      {viewRequestModalOpen && selectedRequest && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg border border-gray-100 overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900 flex items-center">
                <FileText size={20} className="mr-2 text-primary-600" />
                <span>Demo Request Details</span>
              </h3>
              <button
                onClick={() => setViewRequestModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm border-b border-gray-100 pb-4">
                <div>
                  <span className="text-gray-400 block text-xs">Student Name</span>
                  <strong className="text-gray-900 font-semibold">{selectedRequest.name}</strong>
                </div>
                <div>
                  <span className="text-gray-400 block text-xs">Date Received</span>
                  <span className="text-gray-900 font-mono text-xs">{new Date(selectedRequest.created_at).toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-xs">Email Address</span>
                  <a href={`mailto:${selectedRequest.email}`} className="text-primary-600 hover:underline">{selectedRequest.email}</a>
                </div>
                <div>
                  <span className="text-gray-400 block text-xs">Phone Number</span>
                  <a href={`tel:${selectedRequest.phone}`} className="text-primary-600 hover:underline">{selectedRequest.phone}</a>
                </div>
              </div>

              <div>
                <span className="text-gray-400 block text-sm mb-1">Selected Subject / Course</span>
                <span className="inline-flex px-3 py-1 bg-primary-50 border border-primary-100 rounded-full text-xs font-semibold text-primary-800">
                  {selectedRequest.subject}
                </span>
              </div>

              <div>
                <span className="text-gray-400 block text-sm mb-1">Additional Message</span>
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-sm text-gray-700 leading-relaxed font-normal whitespace-pre-line min-h-[100px]">
                  {selectedRequest.message || <span className="italic text-gray-400">No message provided.</span>}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end space-x-3">
              <button
                onClick={() => setViewRequestModalOpen(false)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition-colors text-sm"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setViewRequestModalOpen(false);
                  handleDeleteRequest(selectedRequest.id);
                }}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors text-sm"
              >
                Delete Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: TESTIMONIAL ADD / EDIT */}
      {testimonialModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                {selectedTestimonial ? 'Edit Testimonial' : 'Add New Testimonial'}
              </h3>
              <button onClick={() => setTestimonialModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveTestimonial} className="p-6 space-y-4">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded text-red-700 text-sm flex items-center">
                  <AlertCircle size={16} className="mr-2" />{error}
                </div>
              )}
              {success && (
                <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded text-green-700 text-sm flex items-center">
                  <CheckCircle size={16} className="mr-2" />{success}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text" required
                    value={testimonialForm.name}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                    placeholder="e.g. Sarah Rahman"
                    className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role / Title</label>
                  <input
                    type="text" required
                    value={testimonialForm.role}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, role: e.target.value })}
                    placeholder="e.g. Parent of 2 Kids"
                    className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5 Stars)</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setTestimonialForm({ ...testimonialForm, rating: star })}
                      className="p-1 transition-transform hover:scale-110"
                    >
                      <Star
                        size={24}
                        className={star <= testimonialForm.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Review Message</label>
                <textarea
                  required
                  rows="4"
                  value={testimonialForm.content}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, content: e.target.value })}
                  placeholder="Enter the student or parent review..."
                  className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setTestimonialModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg shadow-md transition-all text-sm"
                >
                  Save Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: TEACHER EDIT / CREATE */}
      {teacherModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl border border-gray-100 overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                {selectedTeacher ? `Edit Teacher: ${selectedTeacher.name}` : 'Add New Teacher'}
              </h3>
              <button
                onClick={() => setTeacherModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSaveTeacher} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text" required
                    value={teacherForm.name}
                    onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                    placeholder="e.g. Mudassir Ahmed"
                    className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject / Specialization</label>
                  <input
                    type="text" required
                    value={teacherForm.subject}
                    onChange={(e) => setTeacherForm({ ...teacherForm, subject: e.target.value })}
                    placeholder="e.g. Tajweed & Memorization"
                    className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select
                    value={teacherForm.gender}
                    onChange={(e) => setTeacherForm({ ...teacherForm, gender: e.target.value })}
                    className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Background Class</label>
                  <input
                    type="text"
                    value={teacherForm.bg_color}
                    onChange={(e) => setTeacherForm({ ...teacherForm, bg_color: e.target.value })}
                    placeholder="bg-primary-600 or bg-secondary-600"
                    className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Order (Sort Index)</label>
                  <input
                    type="number"
                    min="0"
                    value={teacherForm.order_index}
                    onChange={(e) => setTeacherForm({ ...teacherForm, order_index: parseInt(e.target.value) || 0 })}
                    placeholder="e.g. 1"
                    className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Teacher Photo</label>

                {/* Image preview */}
                {teacherForm.image_url && (
                  <div className="mb-3 flex items-center gap-3">
                    <img
                      src={teacherForm.image_url}
                      alt="Preview"
                      className="w-16 h-16 rounded-full object-cover border-2 border-primary-200 shadow"
                    />
                    <div className="text-xs text-gray-500">
                      <span className="font-semibold text-gray-700">Current photo</span><br/>
                      <span className="break-all">{teacherForm.image_url}</span>
                    </div>
                  </div>
                )}

                {/* Upload button */}
                <label className="flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-primary-400 hover:bg-primary-50 transition-all group">
                  <input
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
                    className="hidden"
                    disabled={teacherImageUploading}
                    onChange={async (e) => {
                      const file = e.target.files[0];
                      if (!file) return;
                      setTeacherImageUploading(true);
                      try {
                        const formData = new FormData();
                        formData.append('image', file);
                        const res = await fetch('http://localhost:5000/api/upload/teacher-image', {
                          method: 'POST',
                          headers: { Authorization: `Bearer ${token}` },
                          body: formData
                        });
                        const data = await res.json();
                        if (res.ok && data.success) {
                          setTeacherForm(prev => ({ ...prev, image_url: data.url }));
                        } else {
                          setError(data.message || 'Image upload failed.');
                        }
                      } catch (err) {
                        setError('Could not upload image. Check backend.');
                      } finally {
                        setTeacherImageUploading(false);
                      }
                    }}
                  />
                  {teacherImageUploading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-primary-600 border-solid"></div>
                      <span className="text-sm text-primary-600 font-semibold">Uploading...</span>
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-hover:text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-sm text-gray-500 group-hover:text-primary-600 font-medium">
                        {teacherForm.image_url ? 'Change Photo' : 'Upload Photo'}
                      </span>
                      <span className="text-xs text-gray-400">(JPG, PNG, WEBP — max 5MB)</span>
                    </>
                  )}
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bio / Description</label>
                <textarea
                  rows="3"
                  value={teacherForm.description}
                  onChange={(e) => setTeacherForm({ ...teacherForm, description: e.target.value })}
                  placeholder="Tell students about this instructor's background and experience..."
                  className="block w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setTeacherModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg shadow-md transition-all text-sm"
                >
                  Save Teacher
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
