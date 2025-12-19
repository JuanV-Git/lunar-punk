import { useState } from 'react';
import { useWeb3 } from '../context/Web3Context';
import { ethers } from 'ethers';
import styles from '../styles/CreateEventModal.module.css';

export default function CreateEventModal({ onClose, onSuccess }) {
  const { contract } = useWeb3();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    date: '',
    price: '',
    maxTickets: '',
    imageURI: '',
    location: '',
  });
  const [creating, setCreating] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!contract) {
      alert('Por favor conecta tu wallet primero');
      return;
    }

    setCreating(true);
    try {
      // Convertir fecha a timestamp
      const dateTimestamp = Math.floor(new Date(formData.date).getTime() / 1000);
      // Convertir precio a wei
      const priceWei = ethers.parseEther(formData.price);

      const tx = await contract.createEvent(
        formData.name,
        formData.description,
        dateTimestamp,
        priceWei,
        formData.maxTickets,
        formData.imageURI || 'https://via.placeholder.com/400',
        formData.location
      );

      await tx.wait();
      alert('¡Evento creado exitosamente!');
      onSuccess();
    } catch (error) {
      console.error('Error creando evento:', error);
      alert('Error al crear el evento. Verifica todos los campos.');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>Crear Nuevo Evento</h2>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label>Nombre del Evento</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Ej: Lunar Rave 2024"
            />
          </div>
          <div className={styles.formGroup}>
            <label>Descripción</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="3"
              placeholder="Describe tu evento..."
            />
          </div>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Fecha y Hora</label>
              <input
                type="datetime-local"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Ubicación</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                placeholder="Ciudad, País"
              />
            </div>
          </div>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Precio (LUNAR)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                placeholder="100"
              />
            </div>
            <div className={styles.formGroup}>
              <label>Tickets Disponibles</label>
              <input
                type="number"
                name="maxTickets"
                value={formData.maxTickets}
                onChange={handleChange}
                required
                min="1"
                placeholder="100"
              />
            </div>
          </div>
          <div className={styles.formGroup}>
            <label>URL de Imagen (opcional)</label>
            <input
              type="url"
              name="imageURI"
              value={formData.imageURI}
              onChange={handleChange}
              placeholder="https://..."
            />
          </div>
          <div className={styles.formActions}>
            <button type="button" onClick={onClose} className={styles.cancelBtn}>
              Cancelar
            </button>
            <button type="submit" disabled={creating} className={styles.submitBtn}>
              {creating ? 'Creando...' : 'Crear Evento'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

