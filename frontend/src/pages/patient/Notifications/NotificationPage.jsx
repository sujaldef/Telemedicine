import React, { useState, useMemo } from 'react';
import { Link } from "react-router-dom";
import BottomNav from "../../../components/layout/BottomNav";
import { IoArrowBack, IoSearch, IoCheckmarkDoneOutline } from "react-icons/io5";
import { 
  Calendar, 
  FileText, 
  Bell, 
  Check, 
  X, 
  Clock,
  AlertCircle,
  Pill,
  Heart
} from 'lucide-react';

const NotificationsPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'appointment',
      title: 'Appointment Reminder',
      message: 'You have an appointment with Dr. Smith tomorrow at 10:00 AM',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: false,
      priority: 'high'
    },
    {
      id: 2,
      type: 'lab_result',
      title: 'Lab Results Available',
      message: 'Your blood test results are now available to view in your dashboard',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      read: false,
      priority: 'medium'
    },
    {
      id: 3,
      type: 'prescription',
      title: 'Prescription Ready',
      message: 'Your prescription is ready for pickup at City Pharmacy on Main Street',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      read: false,
      priority: 'medium'
    },
    {
      id: 4,
      type: 'medication',
      title: 'Medicine Refill Reminder',
      message: 'Time to refill your blood pressure medication. Only 3 days left.',
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
      read: false,
      priority: 'high'
    },
    {
      id: 5,
      type: 'general',
      title: 'Health Tip of the Day',
      message: 'Remember to take your daily vitamins and stay hydrated throughout the day',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      read: true,
      priority: 'low'
    },
    {
      id: 6,
      type: 'system',
      title: 'Profile Updated',
      message: 'Your emergency contact information has been successfully updated',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      read: true,
      priority: 'low'
    }
  ]);

  const getNotificationIcon = (type) => {
    const iconClass = "w-5 h-5";
    const iconStyle = { color: 'var(--primary-color)' };
    switch (type) {
      case 'appointment':
        return <Calendar className={iconClass} style={iconStyle} />;
      case 'lab_result':
        return <FileText className={iconClass} style={iconStyle} />;
      case 'prescription':
        return <Pill className={iconClass} style={iconStyle} />;
      case 'medication':
        return <Heart className={iconClass} style={iconStyle} />;
      case 'system':
        return <AlertCircle className={iconClass} style={iconStyle} />;
      default:
        return <Bell className={iconClass} style={iconStyle} />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-red-500';
      case 'medium':
        return 'border-orange-500';
      default:
        return 'border-gray-300';
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = diff / (1000 * 60 * 60);
    const days = diff / (1000 * 60 * 60 * 24);

    if (hours < 1) {
      return 'Just now';
    } else if (hours < 24) {
      return `${Math.floor(hours)} hours ago`;
    } else if (days < 7) {
      return `${Math.floor(days)} days ago`;
    } else {
      return timestamp.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: timestamp.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  const handleMarkAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const handleDeleteNotification = (id) => {
    setNotifications(prev =>
      prev.filter(notification => notification.id !== id)
    );
  };

  const filteredNotifications = useMemo(() => {
    let filtered = notifications;

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(notification =>
        notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        notification.message.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by active tab
    switch (activeFilter) {
      case 'Unread':
        filtered = filtered.filter(n => !n.read);
        break;
      case 'Appointments':
        filtered = filtered.filter(n => n.type === 'appointment');
        break;
      case 'Results':
        filtered = filtered.filter(n => n.type === 'lab_result');
        break;
      case 'Medications':
        filtered = filtered.filter(n => n.type === 'prescription' || n.type === 'medication');
        break;
      default:
        break;
    }

    // Sort by timestamp (newest first) and priority
    return filtered.sort((a, b) => {
      if (a.read !== b.read) return a.read ? 1 : -1;
      return b.timestamp - a.timestamp;
    });
  }, [notifications, searchQuery, activeFilter]);

  const unreadCount = notifications.filter(n => !n.read).length;
  const filters = ['All', 'Unread', 'Appointments', 'Results', 'Medications'];

  return (
    <div className="min-h-screen flex flex-col font-sans" style={{ backgroundColor: 'var(--background-main)' }}>
      
      {/* Header */}
      <header className="p-4 flex items-center justify-between" style={{ backgroundColor: 'var(--primary-color)' }}>
        <div className="flex items-center gap-4">
          <Link to="/patient/dashboard" className="text-white">
            <IoArrowBack className="h-6 w-6" />
          </Link>
          <h1 className="text-xl font-semibold text-white">
            Notifications
            {unreadCount > 0 && (
              <span className="ml-2 bg-white text-xs px-2 py-1 rounded-full" 
                    style={{ color: 'var(--primary-color)' }}>
                {unreadCount}
              </span>
            )}
          </h1>
        </div>
        
        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="text-white text-sm px-3 py-1 rounded-full border border-white hover:bg-white"
            style={{ color: 'white' }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'white';
              e.target.style.color = 'var(--primary-color)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = 'white';
            }}
          >
            Mark All Read
          </button>
        )}
      </header>

      <main className="flex-grow p-4 pb-24">
        {/* Search Bar */}
        <div className="bg-white rounded-xl p-3 mb-4 flex items-center gap-3 shadow-sm border" 
             style={{ borderColor: 'var(--border-color)' }}>
          <IoSearch className="h-5 w-5" style={{ color: 'var(--text-light)' }} />
          <input
            type="text"
            placeholder="Search notifications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 outline-none text-sm"
            style={{ color: 'var(--text-dark)' }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="p-1 rounded-full hover:bg-gray-100"
            >
              <X className="h-4 w-4" style={{ color: 'var(--text-light)' }} />
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
                activeFilter === filter
                  ? 'text-white'
                  : 'text-black hover:opacity-80'
              }`}
              style={{
                backgroundColor: activeFilter === filter 
                  ? 'var(--primary-color)' 
                  : 'var(--primary-color-light)'
              }}
            >
              {filter}
              {filter === 'Unread' && unreadCount > 0 && (
                <span className="ml-2 bg-white px-2 py-1 rounded-full text-xs" 
                      style={{ color: 'var(--primary-color)' }}>
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--text-light)' }} />
              <p style={{ color: 'var(--text-light)' }}>
                {searchQuery ? 'No notifications found matching your search.' : 'No notifications yet'}
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`bg-white rounded-xl p-4 shadow-sm border-l-4 transition-all hover:shadow-md ${
                  getPriorityColor(notification.priority)
                } ${notification.read ? 'opacity-75' : ''}`}
                style={{ borderRightColor: 'var(--border-color)' }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className={`font-semibold text-sm ${
                        notification.read ? 'opacity-70' : ''
                      }`} style={{ color: 'var(--text-dark)' }}>
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <div className="w-2 h-2 rounded-full flex-shrink-0 mt-2" 
                             style={{ backgroundColor: 'var(--primary-color)' }}></div>
                      )}
                    </div>
                    
                    <p className={`text-sm mb-3 leading-relaxed ${
                      notification.read ? 'opacity-60' : ''
                    }`} style={{ color: 'var(--text-medium)' }}>
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" style={{ color: 'var(--text-light)' }} />
                        <span className="text-xs" style={{ color: 'var(--text-light)' }}>
                          {formatTime(notification.timestamp)}
                        </span>
                        {notification.priority === 'high' && (
                          <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                            Urgent
                          </span>
                        )}
                      </div>
                      
                      <div className="flex gap-1">
                        {!notification.read && (
                          <button
                            onClick={() => handleMarkAsRead(notification.id)}
                            className="p-2 rounded-full hover:bg-green-50 transition-colors"
                            title="Mark as read"
                          >
                            <Check className="w-4 h-4 text-green-600" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteNotification(notification.id)}
                          className="p-2 rounded-full hover:bg-red-50 transition-colors"
                          title="Delete notification"
                        >
                          <X className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default NotificationsPage;