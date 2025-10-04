import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  subject: string;
  date: string;
  status: 'present' | 'absent';
  uploadedBy: string;
  uploadedAt: string;
}

export interface EventAttendanceRequest {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  eventName: string;
  eventDate: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
  comments?: string;
}

export interface Event {
  id: string;
  name: string;
  date: string;
  description: string;
  maxParticipants: number;
  currentParticipants: number;
  status: 'active' | 'inactive';
  createdBy: string;
  createdAt: string;
}

interface DataContextType {
  // Attendance Data
  attendanceRecords: AttendanceRecord[];
  addAttendanceRecord: (record: Omit<AttendanceRecord, 'id' | 'uploadedAt'>) => void;
  
  // Event Attendance Requests
  eventRequests: EventAttendanceRequest[];
  addEventRequest: (request: Omit<EventAttendanceRequest, 'id' | 'requestedAt' | 'status'>) => void;
  updateEventRequestStatus: (id: string, status: 'approved' | 'rejected', reviewedBy: string, comments?: string) => void;
  
  // Events
  events: Event[];
  addEvent: (event: Omit<Event, 'id' | 'createdAt' | 'currentParticipants'>) => void;
  updateEvent: (id: string, updates: Partial<Event>) => void;
  
  // Notifications
  notifications: Array<{
    id: string;
    type: 'attendance_upload' | 'event_request' | 'event_approved' | 'event_rejected';
    message: string;
    timestamp: string;
    read: boolean;
    userId: string;
  }>;
  addNotification: (notification: Omit<DataContextType['notifications'][0], 'id' | 'timestamp' | 'read'>) => void;
  markNotificationAsRead: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider = ({ children }: DataProviderProps) => {
  // Sample attendance records for demonstration
  const sampleAttendanceRecords: AttendanceRecord[] = [
    {
      id: '1',
      studentId: 'student1',
      studentName: 'John Doe',
      rollNumber: 'CE21045',
      subject: 'Data Structures',
      date: '2024-01-15',
      status: 'present',
      uploadedBy: 'Dr. Smith',
      uploadedAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      studentId: 'student1',
      studentName: 'John Doe',
      rollNumber: 'CE21045',
      subject: 'Computer Networks',
      date: '2024-01-16',
      status: 'present',
      uploadedBy: 'Prof. Johnson',
      uploadedAt: '2024-01-16T09:15:00Z'
    },
    {
      id: '3',
      studentId: 'student1',
      studentName: 'John Doe',
      rollNumber: 'CE21045',
      subject: 'Database Management',
      date: '2024-01-17',
      status: 'absent',
      uploadedBy: 'Dr. Brown',
      uploadedAt: '2024-01-17T11:00:00Z'
    },
    {
      id: '4',
      studentId: 'student1',
      studentName: 'John Doe',
      rollNumber: 'CE21045',
      subject: 'Operating Systems',
      date: '2024-01-18',
      status: 'present',
      uploadedBy: 'Prof. Wilson',
      uploadedAt: '2024-01-18T08:45:00Z'
    },
    {
      id: '5',
      studentId: 'student1',
      studentName: 'John Doe',
      rollNumber: 'CE21045',
      subject: 'Data Structures',
      date: '2024-01-19',
      status: 'present',
      uploadedBy: 'Dr. Smith',
      uploadedAt: '2024-01-19T10:30:00Z'
    },
    {
      id: '6',
      studentId: 'student1',
      studentName: 'John Doe',
      rollNumber: 'CE21045',
      subject: 'Computer Networks',
      date: '2024-01-20',
      status: 'absent',
      uploadedBy: 'Prof. Johnson',
      uploadedAt: '2024-01-20T09:15:00Z'
    }
  ];

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [eventRequests, setEventRequests] = useState<EventAttendanceRequest[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [notifications, setNotifications] = useState<DataContextType['notifications']>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedAttendance = localStorage.getItem('attendanceRecords');
    const storedRequests = localStorage.getItem('eventRequests');
    const storedEvents = localStorage.getItem('events');
    const storedNotifications = localStorage.getItem('notifications');

    if (storedAttendance) {
      setAttendanceRecords(JSON.parse(storedAttendance));
    } else {
      // Initialize with sample data if no data exists
      setAttendanceRecords(sampleAttendanceRecords);
    }
    if (storedRequests) {
      setEventRequests(JSON.parse(storedRequests));
    }
    if (storedEvents) {
      setEvents(JSON.parse(storedEvents));
    }
    if (storedNotifications) {
      setNotifications(JSON.parse(storedNotifications));
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('attendanceRecords', JSON.stringify(attendanceRecords));
  }, [attendanceRecords]);

  useEffect(() => {
    localStorage.setItem('eventRequests', JSON.stringify(eventRequests));
  }, [eventRequests]);

  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }, [notifications]);

  const addAttendanceRecord = (record: Omit<AttendanceRecord, 'id' | 'uploadedAt'>) => {
    const newRecord: AttendanceRecord = {
      ...record,
      id: Math.random().toString(36).substr(2, 9),
      uploadedAt: new Date().toISOString(),
    };
    
    setAttendanceRecords(prev => [...prev, newRecord]);
    
    // Add notification for students
    addNotification({
      type: 'attendance_upload',
      message: `New attendance record uploaded for ${record.subject}`,
      userId: 'all_students',
    });
  };

  const addEventRequest = (request: Omit<EventAttendanceRequest, 'id' | 'requestedAt' | 'status'>) => {
    const newRequest: EventAttendanceRequest = {
      ...request,
      id: Math.random().toString(36).substr(2, 9),
      requestedAt: new Date().toISOString(),
      status: 'pending',
    };
    
    setEventRequests(prev => [...prev, newRequest]);
    
    // Add notification for faculty
    addNotification({
      type: 'event_request',
      message: `New event attendance request from ${request.studentName}`,
      userId: 'all_faculty',
    });
  };

  const updateEventRequestStatus = (id: string, status: 'approved' | 'rejected', reviewedBy: string, comments?: string) => {
    setEventRequests(prev => 
      prev.map(request => 
        request.id === id 
          ? { 
              ...request, 
              status, 
              reviewedBy, 
              reviewedAt: new Date().toISOString(),
              comments 
            }
          : request
      )
    );

    const request = eventRequests.find(r => r.id === id);
    if (request) {
      addNotification({
        type: status === 'approved' ? 'event_approved' : 'event_rejected',
        message: `Your event attendance request has been ${status}`,
        userId: request.studentId,
      });
    }
  };

  const addEvent = (event: Omit<Event, 'id' | 'createdAt' | 'currentParticipants'>) => {
    const newEvent: Event = {
      ...event,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      currentParticipants: 0,
    };
    
    setEvents(prev => [...prev, newEvent]);
  };

  const updateEvent = (id: string, updates: Partial<Event>) => {
    setEvents(prev => 
      prev.map(event => 
        event.id === id ? { ...event, ...updates } : event
      )
    );
  };

  const addNotification = (notification: Omit<DataContextType['notifications'][0], 'id' | 'timestamp' | 'read'>) => {
    const newNotification: DataContextType['notifications'][0] = {
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      read: false,
    };
    
    setNotifications(prev => [...prev, newNotification]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const value: DataContextType = {
    attendanceRecords,
    addAttendanceRecord,
    eventRequests,
    addEventRequest,
    updateEventRequestStatus,
    events,
    addEvent,
    updateEvent,
    notifications,
    addNotification,
    markNotificationAsRead,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
