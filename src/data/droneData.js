export const droneData = {
  id: 'DRN-2025-X1',
  name: 'Skyrider Pro',
  status: 'active',
  battery: {
    level: 85,
    estimatedFlightTime: 25,
    temperature: 28,
    health: 92,
    cycles: 23
  },
  currentSpeed: 12.5,
  maxSpeed: 25,
  altitude: 105,
  maxAltitude: 500,
  location: {
    latitude: 41.0082,
    longitude: 28.9784
  },
  connection: {
    status: 'connected',
    signalStrength: 85,
    latency: 35
  },
  weather: {
    temperature: 22,
    windSpeed: 4.5,
    windDirection: 'NE',
    humidity: 65,
    pressure: 1013,
    visibility: 10,
    condition: 'clear'
  },
  camera: {
    status: 'off',
    resolution: '4K',
    battery: 90,
    storage: {
      used: 128,
      total: 512
    }
  },
  mission: {
    current: null,
    completed: 78,
    scheduled: 2
  },
  flightLogs: [
    {
      id: 'FL-20250615-001',
      date: '2025-06-15',
      duration: 28,
      distance: 4.2,
      maxAltitude: 320,
      maxSpeed: 18.6,
      batteryUsed: 45
    },
    {
      id: 'FL-20250612-002',
      date: '2025-06-12',
      duration: 42,
      distance: 8.5,
      maxAltitude: 380,
      maxSpeed: 22.3,
      batteryUsed: 68
    },
    {
      id: 'FL-20250608-003',
      date: '2025-06-08',
      duration: 15,
      distance: 2.1,
      maxAltitude: 180,
      maxSpeed: 15.7,
      batteryUsed: 25
    }
  ],
  maintenance: {
    lastCheck: '2025-06-01',
    nextScheduled: '2025-07-01',
    issues: [
      {
        id: 'MAINT-001',
        component: 'Pervane',
        severity: 'low',
        description: 'Sol ön pervanede küçük aşınma',
        reportedDate: '2025-06-10'
      }
    ],
    
    // Yeni kısım EKLENDİ‼️
    history: [
      {
        id: 'BAKIM-003',
        date: '2025-06-01',
        activity: 'Genel kontrol, temizlik ve yazılım güncellemesi',
        notes: 'Tüm testler tamamlandı, yazılımlar güncellendi.',
        technician: 'Ahmet Yılmaz'
      },
      {
        id: 'BAKIM-002',
        date: '2025-03-17',
        activity: 'Batarya kalibrasyonu & pervane kontrolü',
        notes: 'Batarya yeniden kalibre edildi, pervanelerde küçük temizlik yapıldı.',
        technician: 'Ayşe Demir'
      },
      {
        id: 'BAKIM-001',
        date: '2024-12-05',
        activity: 'Motor, gimbal ve GPS genel bakımı',
        notes: 'Motor, gimbal ve GPS test edildi ve temizlendi.',
        technician: 'Mehmet Yıldız'
      }
    ],

    flightHours: 156
  }
};