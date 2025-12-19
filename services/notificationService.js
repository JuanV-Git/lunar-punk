// Servicio de notificaciones push global para Lunar Punk

class NotificationService {
  constructor() {
    this.permission = null;
    this.checkPermission();
    this.listeners = [];
  }

  async checkPermission() {
    if ('Notification' in window) {
      this.permission = Notification.permission;
    }
  }

  async requestPermission() {
    if (!('Notification' in window)) {
      console.warn('Este navegador no soporta notificaciones');
      return false;
    }

    if (this.permission === 'granted') {
      return true;
    }

    if (this.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      this.permission = permission;
      return permission === 'granted';
    }

    return false;
  }

  showNotification(title, options = {}) {
    if (this.permission !== 'granted') {
      console.warn('Permisos de notificación no otorgados');
      return;
    }

    const defaultOptions = {
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      tag: 'lunar-punk',
      requireInteraction: false,
      ...options
    };

    const notification = new Notification(title, defaultOptions);
    
    // Manejar click en notificación
    notification.onclick = () => {
      window.focus();
      if (options.url) {
        window.location.href = options.url;
      }
      notification.close();
    };

    return notification;
  }

  // ============================================
  // NOTIFICACIONES POR SECCIÓN
  // ============================================

  // Noticias
  notifyNewNews(title, summary) {
    return this.showNotification('📰 Nueva Noticia', {
      body: `${title}: ${summary}`,
      tag: 'news',
      url: '/noticias'
    });
  }

  // Streaming
  notifyNewVideo(videoTitle) {
    return this.showNotification('📺 Nuevo Video', {
      body: `${videoTitle} ya está disponible`,
      tag: 'streaming',
      url: '/streaming'
    });
  }

  // Tickets y Eventos
  notifyNewEvent(eventName) {
    return this.showNotification('🎵 Nuevo Evento', {
      body: `${eventName} ya está disponible. Compra tus tickets ahora.`,
      tag: 'event',
      requireInteraction: true,
      url: '/tickets'
    });
  }

  notifyEventReminder(eventName, hoursUntil) {
    return this.showNotification('⏰ Recordatorio de Evento', {
      body: `${eventName} es en ${hoursUntil} hora${hoursUntil > 1 ? 's' : ''}. ¡No olvides asistir!`,
      tag: 'event-reminder',
      requireInteraction: true,
      url: '/mis-tickets'
    });
  }

  notifyTicketPurchased(eventName, ticketCount) {
    return this.showNotification('✅ Entrada Comprada', {
      body: `Has comprado ${ticketCount} entrada${ticketCount > 1 ? 's' : ''} para ${eventName}`,
      tag: 'ticket-purchased',
      url: '/mis-tickets'
    });
  }

  notifyLowStock(eventName, ticketsLeft) {
    return this.showNotification('⚠️ Pocas Entradas', {
      body: `Solo quedan ${ticketsLeft} entradas para ${eventName}`,
      tag: 'low-stock',
      requireInteraction: true,
      url: '/tickets'
    });
  }

  // Energía Lunar
  notifyEnergyAvailable() {
    return this.showNotification('🌙 Energía Lunar Disponible', {
      body: 'Ya puedes reclamar tu energía lunar diaria. ¡100 LUNAR te esperan!',
      tag: 'energy-available',
      url: '/'
    });
  }

  notifyEnergyLow(balance) {
    return this.showNotification('⚠️ Energía Lunar Baja', {
      body: `Tu balance es bajo (${balance} LUNAR). Reclama tu energía diaria.`,
      tag: 'energy-low',
      url: '/'
    });
  }

  // Recompensas
  notifyAttendanceReward(amount) {
    return this.showNotification('🎉 Recompensa Recibida', {
      body: `Has recibido ${amount} LUNAR por confirmar tu asistencia.`,
      tag: 'reward',
      url: '/mis-tickets'
    });
  }

  // Actualizaciones de Plataforma
  notifyPlatformUpdate(title, description) {
    return this.showNotification(`🔄 ${title}`, {
      body: description,
      tag: 'platform-update',
      requireInteraction: true,
      url: '/noticias'
    });
  }

  // ============================================
  // SISTEMA DE TRIGGERS
  // ============================================

  // Verificar y enviar notificaciones programadas
  async checkScheduledNotifications() {
    const settings = this.getNotificationSettings();
    if (!settings.pushEnabled) return;

    // Verificar energía lunar disponible
    if (settings.energyReminders) {
      await this.checkEnergyAvailability();
    }

    // Verificar recordatorios de eventos
    if (settings.eventReminders) {
      await this.checkEventReminders();
    }
  }

  async checkEnergyAvailability() {
    // En producción, verificaría desde el contrato
    // Por ahora es simulación
    const lastClaim = localStorage.getItem('lastEnergyClaim');
    if (lastClaim) {
      const hoursSinceClaim = (Date.now() - parseInt(lastClaim)) / (1000 * 60 * 60);
      if (hoursSinceClaim >= 24) {
        this.notifyEnergyAvailable();
      }
    }
  }

  async checkEventReminders() {
    // En producción, verificaría eventos del usuario desde el contrato
    // Por ahora es simulación
    const userEvents = JSON.parse(localStorage.getItem('userEvents') || '[]');
    const now = new Date();
    
    userEvents.forEach(event => {
      const eventDate = new Date(event.date);
      const hoursUntil = (eventDate - now) / (1000 * 60 * 60);
      
      // Notificar 24 horas antes
      if (hoursUntil > 0 && hoursUntil <= 24 && !event.reminderSent) {
        this.notifyEventReminder(event.name, Math.floor(hoursUntil));
        event.reminderSent = true;
      }
    });
    
    localStorage.setItem('userEvents', JSON.stringify(userEvents));
  }

  getNotificationSettings() {
    const saved = localStorage.getItem('notificationSettings');
    return saved ? JSON.parse(saved) : {
      pushEnabled: false,
      newEvents: true,
      eventReminders: true,
      energyReminders: true,
      updates: true
    };
  }
}

// Instancia singleton
const notificationService = new NotificationService();

// Verificar notificaciones cada hora
if (typeof window !== 'undefined') {
  setInterval(() => {
    notificationService.checkScheduledNotifications();
  }, 60 * 60 * 1000); // Cada hora
}

export default notificationService;
