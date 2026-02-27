/**
 * STUDIOFLOW PRO - SISTEMA DE GESTIÓN DE ESTUDIOS DE GRABACIÓN
 * Dominio #10: Sergio Alejandro Cárdenas Rozo
 * Programación Orientada a Objetos con características ES2023
 */

// ============================================
// CLASE BASE - Studio (antes BaseItem)
// ============================================
class Studio {
  #id;
  #name;
  #active;
  #location;
  #dateCreated;
  #hourlyRate;
  #capacity;

  constructor(name, location, hourlyRate = 50, capacity = 5) {
    this.#id = crypto.randomUUID();
    this.#name = name;
    this.#location = location;
    this.#active = true;
    this.#dateCreated = new Date().toISOString();
    this.#hourlyRate = hourlyRate;
    this.#capacity = capacity;
  }

  // Getters
  get id() { return this.#id; }
  get name() { return this.#name; }
  get isActive() { return this.#active; }
  get location() { return this.#location; }
  get dateCreated() { return this.#dateCreated; }
  get hourlyRate() { return this.#hourlyRate; }
  get capacity() { return this.#capacity; }

  // Setters con validación
  set location(value) {
    if (!value || value.trim() === '') {
      throw new Error('La ubicación no puede estar vacía');
    }
    this.#location = value.trim();
  }

  set hourlyRate(value) {
    const rate = Number(value);
    if (isNaN(rate) || rate < 0) {
      throw new Error('La tarifa por hora debe ser un número positivo');
    }
    this.#hourlyRate = rate;
  }

  set capacity(value) {
    const cap = Number(value);
    if (isNaN(cap) || cap < 1) {
      throw new Error('La capacidad debe ser al menos 1');
    }
    this.#capacity = cap;
  }

  // Métodos de instancia
  activate() {
    if (this.#active) {
      return { success: false, message: 'El estudio ya está disponible' };
    }
    this.#active = true;
    return { success: true, message: 'Estudio disponible para reservas' };
  }

  deactivate() {
    if (!this.#active) {
      return { success: false, message: 'El estudio ya está en mantención' };
    }
    this.#active = false;
    return { success: true, message: 'Estudio en mantención' };
  }

  getInfo() {
    throw new Error('El método getInfo() debe ser implementado en la clase hija');
  }

  getType() {
    return this.constructor.name;
  }
}

// Estudio de Grabación
class RecordingStudio extends Studio {
  #microphoneCount;
  #hasIsolationBooth;
  #consoleType;

  constructor(name, location, hourlyRate, capacity, microphoneCount, hasIsolationBooth, consoleType) {
    super(name, location, hourlyRate, capacity);
    this.#microphoneCount = microphoneCount;
    this.#hasIsolationBooth = hasIsolationBooth;
    this.#consoleType = consoleType;
  }

  get microphoneCount() { return this.#microphoneCount; }
  get hasIsolationBooth() { return this.#hasIsolationBooth; }
  get consoleType() { return this.#consoleType; }

  getInfo() {
    return {
      id: this.id,
      name: this.name,
      type: this.getType(),
      location: this.location,
      active: this.isActive,
      hourlyRate: this.hourlyRate,
      capacity: this.capacity,
      microphoneCount: this.#microphoneCount,
      hasIsolationBooth: this.#hasIsolationBooth,
      consoleType: this.#consoleType,
      createdAt: this.dateCreated
    };
  }
}

// Estudio de Mezcla
class MixingStudio extends Studio {
  #monitorBrand;
  #hasAcousticTreatment;
  #daw;

  constructor(name, location, hourlyRate, capacity, monitorBrand, hasAcousticTreatment, daw) {
    super(name, location, hourlyRate, capacity);
    this.#monitorBrand = monitorBrand;
    this.#hasAcousticTreatment = hasAcousticTreatment;
    this.#daw = daw;
  }

  get monitorBrand() { return this.#monitorBrand; }
  get hasAcousticTreatment() { return this.#hasAcousticTreatment; }
  get daw() { return this.#daw; }

  getInfo() {
    return {
      id: this.id,
      name: this.name,
      type: this.getType(),
      location: this.location,
      active: this.isActive,
      hourlyRate: this.hourlyRate,
      capacity: this.capacity,
      monitorBrand: this.#monitorBrand,
      hasAcousticTreatment: this.#hasAcousticTreatment,
      daw: this.#daw,
      createdAt: this.dateCreated
    };
  }
}

// Estudio de Masterización
class MasteringStudio extends Studio {
  #converter;
  #hasAnalogGear;
  #specialization;

  constructor(name, location, hourlyRate, capacity, converter, hasAnalogGear, specialization) {
    super(name, location, hourlyRate, capacity);
    this.#converter = converter;
    this.#hasAnalogGear = hasAnalogGear;
    this.#specialization = specialization;
  }

  get converter() { return this.#converter; }
  get hasAnalogGear() { return this.#hasAnalogGear; }
  get specialization() { return this.#specialization; }

  getInfo() {
    return {
      id: this.id,
      name: this.name,
      type: this.getType(),
      location: this.location,
      active: this.isActive,
      hourlyRate: this.hourlyRate,
      capacity: this.capacity,
      converter: this.#converter,
      hasAnalogGear: this.#hasAnalogGear,
      specialization: this.#specialization,
      createdAt: this.dateCreated
    };
  }
}

// Sala de Ensayo
class RehearsalRoom extends Studio {
  #hasDrums;
  #hasPA;
  #hasAmps;

  constructor(name, location, hourlyRate, capacity, hasDrums, hasPA, hasAmps) {
    super(name, location, hourlyRate, capacity);
    this.#hasDrums = hasDrums;
    this.#hasPA = hasPA;
    this.#hasAmps = hasAmps;
  }

  get hasDrums() { return this.#hasDrums; }
  get hasPA() { return this.#hasPA; }
  get hasAmps() { return this.#hasAmps; }

  getInfo() {
    return {
      id: this.id,
      name: this.name,
      type: this.getType(),
      location: this.location,
      active: this.isActive,
      hourlyRate: this.hourlyRate,
      capacity: this.capacity,
      hasDrums: this.#hasDrums,
      hasPA: this.#hasPA,
      hasAmps: this.#hasAmps,
      createdAt: this.dateCreated
    };
  }
}


class Person {
  #id;
  #name;
  #email;
  #registrationDate;

  constructor(name, email) {
    this.#id = crypto.randomUUID();
    this.#name = name;
    this.#email = email;
    this.#registrationDate = new Date().toISOString();
  }

  get id() { return this.#id; }
  get name() { return this.#name; }
  get email() { return this.#email; }
  get registrationDate() { return this.#registrationDate; }

  set email(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      throw new Error('Formato de email inválido');
    }
    this.#email = value;
  }

  getInfo() {
    return {
      id: this.#id,
      name: this.#name,
      email: this.#email,
      registrationDate: this.#registrationDate
    };
  }
}



// Cliente regular (músico)
class RegularClient extends Person {
  #instrument;
  #genre;
  #bookingCount;

  constructor(name, email, instrument, genre) {
    super(name, email);
    this.#instrument = instrument;
    this.#genre = genre;
    this.#bookingCount = 0;
  }

  get instrument() { return this.#instrument; }
  get genre() { return this.#genre; }
  get bookingCount() { return this.#bookingCount; }

  incrementBookings() {
    this.#bookingCount++;
  }

  getInfo() {
    return {
      ...super.getInfo(),
      type: this.constructor.name,
      instrument: this.#instrument,
      genre: this.#genre,
      bookingCount: this.#bookingCount
    };
  }
}

// Productor musical
class ProducerClient extends Person {
  #productionCount;
  #studioPreference;
  #hasProTools;

  constructor(name, email, productionCount, studioPreference, hasProTools) {
    super(name, email);
    this.#productionCount = productionCount;
    this.#studioPreference = studioPreference;
    this.#hasProTools = hasProTools;
  }

  get productionCount() { return this.#productionCount; }
  get studioPreference() { return this.#studioPreference; }
  get hasProTools() { return this.#hasProTools; }

  getInfo() {
    return {
      ...super.getInfo(),
      type: this.constructor.name,
      productionCount: this.#productionCount,
      studioPreference: this.#studioPreference,
      hasProTools: this.#hasProTools
    };
  }
}

// Dueño de estudio
class StudioOwner extends Person {
  #studiosOwned;
  #yearsExperience;
  #investment;

  constructor(name, email, yearsExperience, investment) {
    super(name, email);
    this.#studiosOwned = [];
    this.#yearsExperience = yearsExperience;
    this.#investment = investment;
  }

  get studiosOwned() { return [...this.#studiosOwned]; }
  get yearsExperience() { return this.#yearsExperience; }
  get investment() { return this.#investment; }

  addStudio(studioId) {
    this.#studiosOwned.push(studioId);
  }

  getInfo() {
    return {
      ...super.getInfo(),
      type: this.constructor.name,
      studiosOwned: this.#studiosOwned.length,
      yearsExperience: this.#yearsExperience,
      investment: this.#investment
    };
  }
}


class Booking {
  #id;
  #studioId;
  #clientId;
  #date;
  #hours;
  #totalPrice;
  #status;
  #createdAt;

  constructor(studioId, clientId, date, hours, hourlyRate) {
    this.#id = crypto.randomUUID();
    this.#studioId = studioId;
    this.#clientId = clientId;
    this.#date = date;
    this.#hours = hours;
    this.#totalPrice = hourlyRate * hours;
    this.#status = 'active';
    this.#createdAt = new Date().toISOString();
  }

  get id() { return this.#id; }
  get studioId() { return this.#studioId; }
  get clientId() { return this.#clientId; }
  get date() { return this.#date; }
  get hours() { return this.#hours; }
  get totalPrice() { return this.#totalPrice; }
  get status() { return this.#status; }
  get createdAt() { return this.#createdAt; }

  complete() {
    this.#status = 'completed';
    return { success: true, message: 'Reserva completada' };
  }

  cancel() {
    this.#status = 'cancelled';
    return { success: true, message: 'Reserva cancelada' };
  }

  isOverdue() {
    const bookingDate = new Date(this.#date);
    const today = new Date();
    return bookingDate < today && this.#status === 'active';
  }
}


class StudioSystem {
  #studios = [];
  #clients = [];
  #bookings = [];

  static {
    this.VERSION = '2.0.0';
    this.MAX_STUDIOS = 500;
    this.SYSTEM_NAME = 'StudioFlow Pro';
    this.SUPPORTED_AUDIO_FORMATS = ['WAV', 'AIFF', 'FLAC', 'MP3'];
    console.log(`🎵 ${this.SYSTEM_NAME} v${this.VERSION} - Sistema de Gestión de Estudios cargado`);
  }

  static isValidId(id) {
    return typeof id === 'string' && id.length > 0;
  }

  static generateId() {
    return crypto.randomUUID();
  }

  static formatCurrency(amount) {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  }

  // Métodos CRUD para estudios
  addStudio(studio) {
    if (!(studio instanceof Studio)) {
      return { success: false, message: 'El estudio debe ser instancia de Studio' };
    }
    if (this.#studios.length >= StudioSystem.MAX_STUDIOS) {
      return { success: false, message: 'Límite de estudios alcanzado' };
    }
    this.#studios.push(studio);
    this.saveToLocalStorage();
    return { success: true, message: 'Estudio agregado correctamente', studio };
  }

  removeStudio(id) {
    const index = this.#studios.findIndex(studio => studio.id === id);
    if (index === -1) {
      return { success: false, message: 'Estudio no encontrado' };
    }
    const removed = this.#studios.splice(index, 1)[0];
    this.saveToLocalStorage();
    return { success: true, message: 'Estudio eliminado', studio: removed };
  }

  findStudio(id) {
    return this.#studios.find(studio => studio.id === id) ?? null;
  }

  getAllStudios() {
    return [...this.#studios];
  }

  // Métodos de búsqueda y filtrado
  searchByName(query) {
    const searchTerm = query.toLowerCase();
    return this.#studios.filter(studio =>
      studio.name.toLowerCase().includes(searchTerm)
    );
  }

  filterByType(type) {
    return this.#studios.filter(studio => studio.getType() === type);
  }

  filterByStatus(active) {
    return this.#studios.filter(studio => studio.isActive === active);
  }

  // Métodos para clientes
  addClient(client) {
    if (!(client instanceof Person)) {
      return { success: false, message: 'Debe ser instancia de Person' };
    }
    this.#clients.push(client);
    this.saveToLocalStorage();
    return { success: true, message: 'Cliente registrado', client };
  }

  findClientByEmail(email) {
    return this.#clients.find(client => client.email === email) ?? null;
  }

  findClientById(id) {
    return this.#clients.find(client => client.id === id) ?? null;
  }

  getAllClients() {
    return [...this.#clients];
  }

  // Métodos para reservas
  createBooking(studioId, clientId, date, hours) {
    const studio = this.findStudio(studioId);
    const client = this.findClientById(clientId);

    if (!studio) {
      return { success: false, message: 'Estudio no encontrado' };
    }
    if (!client) {
      return { success: false, message: 'Cliente no encontrado' };
    }
    if (!studio.isActive) {
      return { success: false, message: 'El estudio no está disponible' };
    }

    const booking = new Booking(studioId, clientId, date, hours, studio.hourlyRate);
    this.#bookings.push(booking);

    if (client instanceof RegularClient) {
      client.incrementBookings();
    }

    this.saveToLocalStorage();
    return { success: true, message: 'Reserva creada', booking };
  }

  getAllBookings() {
    return [...this.#bookings];
  }

  getActiveBookings() {
    return this.#bookings.filter(b => b.status === 'active');
  }

  completeBooking(bookingId) {
    const booking = this.#bookings.find(b => b.id === bookingId);
    if (!booking) {
      return { success: false, message: 'Reserva no encontrada' };
    }
    const result = booking.complete();
    this.saveToLocalStorage();
    return result;
  }

  // Estadísticas
  getStats() {
    const total = this.#studios.length;
    const active = this.#studios.filter(studio => studio.isActive).length;
    const inactive = total - active;
    const totalClients = this.#clients.length;
    const activeBookings = this.#bookings.filter(b => b.status === 'active').length;
    const totalRevenue = this.#bookings
      .filter(b => b.status === 'completed')
      .reduce((sum, b) => sum + b.totalPrice, 0);

    const byType = this.#studios.reduce((acc, studio) => {
      const type = studio.getType();
      acc[type] = (acc[type] ?? 0) + 1;
      return acc;
    }, {});

    const byClientType = this.#clients.reduce((acc, client) => {
      const type = client.constructor.name;
      acc[type] = (acc[type] ?? 0) + 1;
      return acc;
    }, {});

    return {
      total,
      active,
      inactive,
      totalClients,
      activeBookings,
      totalRevenue,
      byType,
      byClientType
    };
  }

  // Persistencia
  saveToLocalStorage() {
    try {
      const data = {
        studios: this.#studios.map(studio => ({
          ...studio.getInfo(),
          constructor: studio.constructor.name
        })),
        clients: this.#clients.map(client => client.getInfo()),
        bookings: this.#bookings.map(b => ({
          id: b.id,
          studioId: b.studioId,
          clientId: b.clientId,
          date: b.date,
          hours: b.hours,
          totalPrice: b.totalPrice,
          status: b.status,
          createdAt: b.createdAt
        }))
      };
      localStorage.setItem('studioflow_data', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  loadFromLocalStorage() {
    try {
      const data = localStorage.getItem('studioflow_data');
      if (!data) return;

      const parsed = JSON.parse(data);
      
      // Reconstruir estudios
      this.#studios = parsed.studios.map(s => {
        switch (s.type) {
          case 'RecordingStudio':
            return new RecordingStudio(s.name, s.location, s.hourlyRate, s.capacity, 
              s.microphoneCount, s.hasIsolationBooth, s.consoleType);
          case 'MixingStudio':
            return new MixingStudio(s.name, s.location, s.hourlyRate, s.capacity,
              s.monitorBrand, s.hasAcousticTreatment, s.daw);
          case 'MasteringStudio':
            return new MasteringStudio(s.name, s.location, s.hourlyRate, s.capacity,
              s.converter, s.hasAnalogGear, s.specialization);
          case 'RehearsalRoom':
            return new RehearsalRoom(s.name, s.location, s.hourlyRate, s.capacity,
              s.hasDrums, s.hasPA, s.hasAmps);
          default:
            return null;
        }
      }).filter(s => s !== null);

      // Reconstruir clientes
      this.#clients = parsed.clients.map(c => {
        switch (c.type) {
          case 'RegularClient':
            return new RegularClient(c.name, c.email, c.instrument, c.genre);
          case 'ProducerClient':
            return new ProducerClient(c.name, c.email, c.productionCount, c.studioPreference, c.hasProTools);
          case 'StudioOwner':
            return new StudioOwner(c.name, c.email, c.yearsExperience, c.investment);
          default:
            return null;
        }
      }).filter(c => c !== null);

      // Reconstruir reservas (simplificado)
      this.#bookings = parsed.bookings.map(b => {
        const booking = new Booking(b.studioId, b.clientId, b.date, b.hours, b.totalPrice / b.hours);
        booking._status = b.status;
        return booking;
      });
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
  }
}


const system = new StudioSystem();
system.loadFromLocalStorage();


const itemForm = document.getElementById('item-form');
const itemList = document.getElementById('item-list');
const userList = document.getElementById('user-list');
const transactionList = document.getElementById('transaction-list');
const statsContainer = document.getElementById('stats-container');
const breakdownContainer = document.getElementById('breakdown-container');
const filterType = document.getElementById('filter-type');
const filterStatus = document.getElementById('filter-status');
const searchInput = document.getElementById('search-input');
const addItemBtn = document.getElementById('add-item-btn');
const addUserBtn = document.getElementById('add-user-btn');
const newBookingBtn = document.getElementById('new-booking-btn');
const itemModal = document.getElementById('item-modal');
const userModal = document.getElementById('user-modal');
const bookingModal = document.getElementById('booking-modal');
const closeModal = document.getElementById('close-modal');
const closeUserModal = document.getElementById('close-user-modal');
const closeBookingModal = document.getElementById('close-booking-modal');
const cancelBtn = document.getElementById('cancel-btn');
const cancelUserBtn = document.getElementById('cancel-user-btn');
const cancelBookingBtn = document.getElementById('cancel-booking-btn');
const userForm = document.getElementById('user-form');
const bookingForm = document.getElementById('booking-form');
const dynamicFields = document.getElementById('dynamic-fields');
const itemTypeSelect = document.getElementById('item-type');
const bookingStudioSelect = document.getElementById('booking-studio');
const bookingClientSelect = document.getElementById('booking-client');

// Elementos de estadísticas
const statTotal = document.getElementById('stat-total');
const statActive = document.getElementById('stat-active');
const statInactive = document.getElementById('stat-inactive');
const statUsers = document.getElementById('stat-users');

// Toast container
const toastContainer = document.createElement('div');
toastContainer.className = 'toast-container';
document.body.appendChild(toastContainer);

// ============================================
// FUNCIONES DE UTILIDAD
// ============================================
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icon = {
    success: 'fa-check-circle',
    error: 'fa-times-circle',
    warning: 'fa-exclamation-triangle',
    info: 'fa-info-circle'
  }[type] || 'fa-info-circle';
  
  toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function updateDynamicFields() {
  const type = itemTypeSelect.value;
  let html = '';

  switch (type) {
    case 'RecordingStudio':
      html = `
        <div class="form-group">
          <label for="mic-count">Número de Micrófonos</label>
          <input type="number" id="mic-count" min="1" value="8" />
        </div>
        <div class="form-group">
          <label for="isolation-booth">
            <input type="checkbox" id="isolation-booth" checked /> ¿Tiene cabina de aislamiento?
          </label>
        </div>
        <div class="form-group">
          <label for="console-type">Tipo de Consola</label>
          <input type="text" id="console-type" value="Neve 88M" />
        </div>
      `;
      break;
    case 'MixingStudio':
      html = `
        <div class="form-group">
          <label for="monitor-brand">Marca de Monitores</label>
          <input type="text" id="monitor-brand" value="Adam Audio" />
        </div>
        <div class="form-group">
          <label for="acoustic-treatment">
            <input type="checkbox" id="acoustic-treatment" checked /> ¿Tratamiento acústico?
          </label>
        </div>
        <div class="form-group">
          <label for="daw">DAW Principal</label>
          <select id="daw">
            <option value="Pro Tools">Pro Tools</option>
            <option value="Logic Pro">Logic Pro</option>
            <option value="Cubase">Cubase</option>
            <option value="Ableton Live">Ableton Live</option>
          </select>
        </div>
      `;
      break;
    case 'MasteringStudio':
      html = `
        <div class="form-group">
          <label for="converter">Convertidor</label>
          <input type="text" id="converter" value="Lynx Hilo" />
        </div>
        <div class="form-group">
          <label for="analog-gear">
            <input type="checkbox" id="analog-gear" checked /> ¿Equipo analógico?
          </label>
        </div>
        <div class="form-group">
          <label for="specialization">Especialización</label>
          <select id="specialization">
            <option value="Rock">Rock</option>
            <option value="Electronic">Electrónica</option>
            <option value="Classical">Clásica</option>
            <option value="Jazz">Jazz</option>
          </select>
        </div>
      `;
      break;
    case 'RehearsalRoom':
      html = `
        <div class="form-group">
          <label for="has-drums">
            <input type="checkbox" id="has-drums" checked /> ¿Batería incluida?
          </label>
        </div>
        <div class="form-group">
          <label for="has-pa">
            <input type="checkbox" id="has-pa" checked /> ¿Sistema de PA?
          </label>
        </div>
        <div class="form-group">
          <label for="has-amps">
            <input type="checkbox" id="has-amps" checked /> ¿Amplificadores?
          </label>
        </div>
      `;
      break;
  }

  dynamicFields.innerHTML = html;
}

function updateBookingSelects() {
  const studios = system.getAllStudios().filter(s => s.isActive);
  const clients = system.getAllClients();

  bookingStudioSelect.innerHTML = '<option value="">Selecciona un estudio</option>' +
    studios.map(s => `<option value="${s.id}">${s.name} - ${StudioSystem.formatCurrency(s.hourlyRate)}/hora</option>`).join('');

  bookingClientSelect.innerHTML = '<option value="">Selecciona un cliente</option>' +
    clients.map(c => `<option value="${c.id}">${c.name} (${c.email})</option>`).join('');
}


function renderStudio(studio) {
  const info = studio.getInfo();
  const statusClass = studio.isActive ? 'available' : 'borrowed';
  const statusText = studio.isActive ? 'Disponible' : 'En Mantención';

  return `
    <div class="item-card ${studio.isActive ? '' : 'inactive'}" data-id="${studio.id}">
      <div class="item-card-header">
        <span class="item-type ${info.type}">${info.type}</span>
        <span class="availability-badge ${statusClass}">${statusText}</span>
      </div>
      <h3 class="item-title"><i class="fas fa-building"></i> ${studio.name}</h3>
      <div class="item-details">
        <p><i class="fas fa-map-marker-alt"></i> ${studio.location}</p>
        <p><i class="fas fa-dollar-sign"></i> ${StudioSystem.formatCurrency(studio.hourlyRate)}/hora</p>
        <p><i class="fas fa-users"></i> Capacidad: ${studio.capacity} personas</p>
        ${info.microphoneCount ? `<p><i class="fas fa-microphone"></i> ${info.microphoneCount} micrófonos</p>` : ''}
        ${info.consoleType ? `<p><i class="fas fa-sliders-h"></i> ${info.consoleType}</p>` : ''}
        ${info.monitorBrand ? `<p><i class="fas fa-volume-up"></i> ${info.monitorBrand}</p>` : ''}
      </div>
      <div class="item-actions">
        <button class="btn-toggle" data-id="${studio.id}">
          <i class="fas ${studio.isActive ? 'fa-pause' : 'fa-play'}"></i>
          ${studio.isActive ? 'Mantener' : 'Activar'}
        </button>
        <button class="btn-delete" data-id="${studio.id}">
          <i class="fas fa-trash"></i> Eliminar
        </button>
      </div>
    </div>
  `;
}

function renderClient(client) {
  const info = client.getInfo();
  const initials = client.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

  return `
    <div class="member-card" data-id="${client.id}">
      <div class="member-avatar">${initials}</div>
      <h3 class="member-name">${client.name}</h3>
      <p class="member-email"><i class="fas fa-envelope"></i> ${client.email}</p>
      <div class="member-stats">
        <div>
          <div class="member-stat-value">${info.bookingCount || info.productionCount || info.yearsExperience || '0'}</div>
          <div class="member-stat-label">${info.bookingCount ? 'Reservas' : info.productionCount ? 'Producciones' : 'Años'}</div>
        </div>
        <div>
          <div class="member-stat-value">${new Date(info.registrationDate).toLocaleDateString().substring(0,5)}</div>
          <div class="member-stat-label">Desde</div>
        </div>
      </div>
      <span class="membership-badge ${info.type}">${info.type}</span>
    </div>
  `;
}

function renderBooking(booking) {
  const studio = system.findStudio(booking.studioId);
  const client = system.findClientById(booking.clientId);
  const isOverdue = booking.isOverdue?.() || false;

  if (!studio || !client) return '';

  return `
    <div class="loan-card ${isOverdue ? 'overdue' : ''}" data-id="${booking.id}">
      <div class="loan-header">
        <span class="loan-item-title"><i class="fas fa-microphone-alt"></i> ${studio.name}</span>
        <span class="loan-status ${booking.status}">${booking.status === 'active' ? 'Activa' : 'Completada'}</span>
      </div>
      <div class="loan-info">
        <p><i class="fas fa-user"></i> ${client.name}</p>
        <p><i class="fas fa-calendar-day"></i> ${new Date(booking.date).toLocaleDateString()}</p>
        <p><i class="fas fa-clock"></i> ${booking.hours} horas</p>
        <p><i class="fas fa-dollar-sign"></i> ${StudioSystem.formatCurrency(booking.totalPrice)}</p>
      </div>
      ${booking.status === 'active' ? `
        <div class="loan-actions">
          <button class="btn-return" data-id="${booking.id}">
            <i class="fas fa-check"></i> Completar
          </button>
        </div>
      ` : ''}
    </div>
  `;
}

function renderItems(items = []) {
  if (items.length === 0) {
    itemList.innerHTML = '';
    document.getElementById('empty-state').style.display = 'block';
    return;
  }
  document.getElementById('empty-state').style.display = 'none';
  itemList.innerHTML = items.map(renderStudio).join('');
}

function renderUsers(users = []) {
  if (users.length === 0) {
    userList.innerHTML = '<div class="empty-state"><p>No hay clientes registrados</p></div>';
    return;
  }
  userList.innerHTML = users.map(renderClient).join('');
}

function renderBookings() {
  const activeBookings = system.getActiveBookings();
  const completedBookings = system.getAllBookings().filter(b => b.status !== 'active');

  const activeHtml = activeBookings.length > 0 
    ? activeBookings.map(renderBooking).join('')
    : '<p class="empty-state">No hay reservas activas</p>';

  const completedHtml = completedBookings.length > 0
    ? completedBookings.slice(0, 5).map(renderBooking).join('')
    : '<p class="empty-state">No hay reservas completadas</p>';

  transactionList.innerHTML = `
    <div class="loans-section">
      <h3><i class="fas fa-clock"></i> Reservas Activas (${activeBookings.length})</h3>
      <div class="loans-list">${activeHtml}</div>
    </div>
    <div class="loans-section">
      <h3><i class="fas fa-history"></i> Últimas Completadas</h3>
      <div class="loans-list">${completedHtml}</div>
    </div>
  `;
}

function renderStats(stats) {
  statTotal.textContent = stats.total;
  statActive.textContent = stats.active;
  statInactive.textContent = stats.inactive;
  statUsers.textContent = stats.totalClients;

  const breakdownHtml = Object.entries(stats.byType).map(([type, count]) => `
    <div class="breakdown-item">
      <span class="breakdown-type">
        <i class="fas ${type === 'RecordingStudio' ? 'fa-microphone' : 
                         type === 'MixingStudio' ? 'fa-sliders-h' : 
                         type === 'MasteringStudio' ? 'fa-magic' : 'fa-drum'}"></i>
        ${type.replace('Studio', '').replace('Room', ' Sala')}
      </span>
      <span class="breakdown-count">${count}</span>
    </div>
  `).join('');

  breakdownContainer.innerHTML = breakdownHtml;
}


function handleFormSubmit(e) {
  e.preventDefault();

  try {
    const type = document.getElementById('item-type').value;
    const name = document.getElementById('item-name').value.trim();
    const location = document.getElementById('item-location').value.trim();
    const hourlyRate = document.getElementById('hourly-rate')?.value || 50;
    const capacity = document.getElementById('capacity')?.value || 5;

    if (!type || !name || !location) {
      showToast('Todos los campos obligatorios deben ser llenados', 'error');
      return;
    }

    let studio;
    switch (type) {
      case 'RecordingStudio':
        const micCount = document.getElementById('mic-count')?.value || 8;
        const hasBooth = document.getElementById('isolation-booth')?.checked || false;
        const consoleType = document.getElementById('console-type')?.value || 'Neve';
        studio = new RecordingStudio(name, location, hourlyRate, capacity, micCount, hasBooth, consoleType);
        break;
      case 'MixingStudio':
        const monitorBrand = document.getElementById('monitor-brand')?.value || 'Adam Audio';
        const hasTreatment = document.getElementById('acoustic-treatment')?.checked || false;
        const daw = document.getElementById('daw')?.value || 'Pro Tools';
        studio = new MixingStudio(name, location, hourlyRate, capacity, monitorBrand, hasTreatment, daw);
        break;
      case 'MasteringStudio':
        const converter = document.getElementById('converter')?.value || 'Lynx';
        const hasAnalog = document.getElementById('analog-gear')?.checked || false;
        const specialization = document.getElementById('specialization')?.value || 'Rock';
        studio = new MasteringStudio(name, location, hourlyRate, capacity, converter, hasAnalog, specialization);
        break;
      case 'RehearsalRoom':
        const hasDrums = document.getElementById('has-drums')?.checked || false;
        const hasPA = document.getElementById('has-pa')?.checked || false;
        const hasAmps = document.getElementById('has-amps')?.checked || false;
        studio = new RehearsalRoom(name, location, hourlyRate, capacity, hasDrums, hasPA, hasAmps);
        break;
      default:
        showToast('Tipo de estudio no válido', 'error');
        return;
    }

    const result = system.addStudio(studio);
    if (result.success) {
      showToast('Estudio agregado correctamente', 'success');
      itemModal.classList.remove('active');
      itemForm.reset();
      handleFilterChange();
      renderStats(system.getStats());
      updateBookingSelects();
    }
  } catch (error) {
    showToast(error.message, 'error');
  }
}

function handleUserSubmit(e) {
  e.preventDefault();

  try {
    const type = document.getElementById('user-role').value;
    const name = document.getElementById('user-name').value.trim();
    const email = document.getElementById('user-email').value.trim();

    if (!type || !name || !email) {
      showToast('Todos los campos son obligatorios', 'error');
      return;
    }

    let client;
    switch (type) {
      case 'RegularClient':
        client = new RegularClient(name, email, 'Guitarra', 'Rock');
        break;
      case 'ProducerClient':
        client = new ProducerClient(name, email, 0, 'Grabación', true);
        break;
      case 'StudioOwner':
        client = new StudioOwner(name, email, 5, 10000);
        break;
      default:
        showToast('Tipo de cliente no válido', 'error');
        return;
    }

    const result = system.addClient(client);
    if (result.success) {
      showToast('Cliente registrado correctamente', 'success');
      userModal.classList.remove('active');
      userForm.reset();
      renderUsers(system.getAllClients());
      renderStats(system.getStats());
      updateBookingSelects();
    }
  } catch (error) {
    showToast(error.message, 'error');
  }
}

function handleBookingSubmit(e) {
  e.preventDefault();

  const studioId = document.getElementById('booking-studio').value;
  const clientId = document.getElementById('booking-client').value;
  const date = document.getElementById('booking-date').value;
  const hours = parseInt(document.getElementById('booking-hours').value);

  if (!studioId || !clientId || !date || !hours) {
    showToast('Todos los campos son obligatorios', 'error');
    return;
  }

  const result = system.createBooking(studioId, clientId, date, hours);
  if (result.success) {
    showToast('Reserva creada correctamente', 'success');
    bookingModal.classList.remove('active');
    bookingForm.reset();
    renderBookings();
    renderStats(system.getStats());
  } else {
    showToast(result.message, 'error');
  }
}

function handleFilterChange() {
  let filtered = system.getAllStudios();

  const type = filterType.value;
  if (type !== 'all') {
    filtered = filtered.filter(s => s.getType() === type);
  }

  const status = filterStatus.value;
  if (status !== 'all') {
    const active = status === 'active';
    filtered = filtered.filter(s => s.isActive === active);
  }

  const search = searchInput.value.toLowerCase();
  if (search) {
    filtered = filtered.filter(s => s.name.toLowerCase().includes(search));
  }

  renderItems(filtered);
}

function handleItemAction(e) {
  const target = e.target.closest('button');
  if (!target) return;

  const itemId = target.dataset.id;
  if (!itemId) return;

  if (target.classList.contains('btn-toggle')) {
    const studio = system.findStudio(itemId);
    if (studio) {
      const result = studio.isActive ? studio.deactivate() : studio.activate();
      showToast(result.message, 'success');
      system.saveToLocalStorage();
      handleFilterChange();
      renderStats(system.getStats());
      updateBookingSelects();
    }
  }

  if (target.classList.contains('btn-delete')) {
    if (confirm('¿Eliminar este estudio permanentemente?')) {
      const result = system.removeStudio(itemId);
      if (result.success) {
        showToast('Estudio eliminado', 'success');
        handleFilterChange();
        renderStats(system.getStats());
        updateBookingSelects();
      }
    }
  }

  if (target.classList.contains('btn-return')) {
    const result = system.completeBooking(itemId);
    if (result.success) {
      showToast('Reserva completada', 'success');
      renderBookings();
      renderStats(system.getStats());
    }
  }
}

itemForm.addEventListener('submit', handleFormSubmit);
userForm.addEventListener('submit', handleUserSubmit);
bookingForm.addEventListener('submit', handleBookingSubmit);

filterType.addEventListener('change', handleFilterChange);
filterStatus.addEventListener('change', handleFilterChange);
searchInput.addEventListener('input', handleFilterChange);
itemList.addEventListener('click', handleItemAction);

addItemBtn.addEventListener('click', () => {
  itemModal.classList.add('active');
  document.getElementById('modal-title').innerHTML = '<i class="fas fa-plus-circle"></i> Agregar Estudio';
  itemForm.reset();
  updateDynamicFields();
});

addUserBtn.addEventListener('click', () => {
  userModal.classList.add('active');
  userForm.reset();
});

newBookingBtn.addEventListener('click', () => {
  if (system.getAllStudios().length === 0) {
    showToast('Debe haber al menos un estudio', 'warning');
    return;
  }
  if (system.getAllClients().length === 0) {
    showToast('Debe haber al menos un cliente', 'warning');
    return;
  }
  updateBookingSelects();
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('booking-date').min = today;
  bookingModal.classList.add('active');
});

itemTypeSelect.addEventListener('change', updateDynamicFields);

// Cerrar modales
[closeModal, cancelBtn].forEach(el => 
  el.addEventListener('click', () => itemModal.classList.remove('active'))
);

[closeUserModal, cancelUserBtn].forEach(el => 
  el.addEventListener('click', () => userModal.classList.remove('active'))
);

[closeBookingModal, cancelBookingBtn].forEach(el => 
  el.addEventListener('click', () => bookingModal.classList.remove('active'))
);

// Cerrar al hacer click fuera
window.addEventListener('click', (e) => {
  if (e.target === itemModal) itemModal.classList.remove('active');
  if (e.target === userModal) userModal.classList.remove('active');
  if (e.target === bookingModal) bookingModal.classList.remove('active');
});

// Tabs navigation
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    
    btn.classList.add('active');
    const tabId = btn.dataset.tab;
    document.getElementById(tabId).classList.add('active');

    // Renderizar contenido según la pestaña
    if (tabId === 'catalog') handleFilterChange();
    if (tabId === 'users') renderUsers(system.getAllClients());
    if (tabId === 'transactions') renderBookings();
    if (tabId === 'stats') renderStats(system.getStats());
  });
});


function init() {
  // Agregar campos base adicionales al formulario de estudio
  const baseFields = `
    <div class="form-row">
      <div class="form-group">
        <label for="hourly-rate">Tarifa por Hora (USD)</label>
        <input type="number" id="hourly-rate" min="10" value="50" />
      </div>
      <div class="form-group">
        <label for="capacity">Capacidad</label>
        <input type="number" id="capacity" min="1" value="5" />
      </div>
    </div>
  `;
  dynamicFields.insertAdjacentHTML('beforebegin', baseFields);

  // Render inicial
  handleFilterChange();
  renderUsers(system.getAllClients());
  renderBookings();
  renderStats(system.getStats());
  updateBookingSelects();

  // Datos de ejemplo si no hay datos
  if (system.getAllStudios().length === 0) {
    const studio1 = new RecordingStudio('Studio A', 'Piso 1', 80, 8, 12, true, 'SSL 4000');
    const studio2 = new MixingStudio('Mix Room', 'Piso 2', 60, 4, 'Genelec', true, 'Pro Tools');
    const studio3 = new RehearsalRoom('Sala de Ensayo', 'Sótano', 25, 10, true, true, true);
    
    system.addStudio(studio1);
    system.addStudio(studio2);
    system.addStudio(studio3);

    const client1 = new RegularClient('Carlos Pérez', 'carlos@email.com', 'Batería', 'Rock');
    const client2 = new ProducerClient('Ana López', 'ana@email.com', 15, 'Mezcla', true);
    
    system.addClient(client1);
    system.addClient(client2);

    handleFilterChange();
    renderUsers(system.getAllClients());
    renderStats(system.getStats());
    updateBookingSelects();
  }

  console.log('✅ StudioFlow Pro inicializado correctamente');
}

document.addEventListener('DOMContentLoaded', init);

