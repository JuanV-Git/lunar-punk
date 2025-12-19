import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useWeb3 } from '../../context/Web3Context';
import TicketOption from '../../components/TicketOption';
import TicketCart from '../../components/TicketCart';
import EventHeader from '../../components/EventHeader';
import StockCounter from '../../components/StockCounter';
import styles from '../../styles/TicketDetail.module.css';
import Navigation from '../../components/Navigation';

export default function TicketDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { account, contract, lunarTokenContract } = useWeb3();
  const [event, setEvent] = useState(null);
  const [ticketOptions, setTicketOptions] = useState([]);
  const [selectedTickets, setSelectedTickets] = useState({});
  const [loading, setLoading] = useState(true);
  const [lunarBalance, setLunarBalance] = useState('0');
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    if (id) {
      loadEventDetails();
      loadLunarBalance();
    }
  }, [id, account, lunarTokenContract]);

  const loadEventDetails = async () => {
    setLoading(true);
    try {
      // Simular carga (en producción vendría del contrato o API)
      await new Promise(resolve => setTimeout(resolve, 800));

      // Mock data
      const mockEvent = {
        id: parseInt(id),
        name: 'Lunar Rave 2024',
        description: 'El evento más esperado del año con los mejores DJs internacionales. Una experiencia única de música electrónica que no te puedes perder.',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        location: 'Buenos Aires, Argentina',
        address: 'Av. Corrientes 1234, CABA',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
        category: 'rave',
        isPromoted: true,
        promoText: '🔥 Últimas 50 entradas con 20% descuento'
      };

      const mockTicketOptions = [
        {
          id: 'general',
          name: 'Entrada General',
          description: 'Acceso general al evento. Incluye acceso a todas las áreas comunes.',
          price: 100,
          currency: 'LUNAR',
          originalPrice: 125,
          discount: 20,
          available: 200,
          sold: 50,
          benefits: [
            '✅ Acceso al evento',
            '✅ Área general',
            '✅ Barra de bebidas',
            '✅ Estacionamiento'
          ],
          isPopular: false
        },
        {
          id: 'vip',
          name: 'Entrada VIP',
          description: 'Experiencia premium con acceso exclusivo a área VIP, barra premium y meet & greet.',
          price: 250,
          currency: 'LUNAR',
          originalPrice: null,
          discount: 0,
          available: 50,
          sold: 20,
          benefits: [
            '✅ Todo lo de General',
            '⭐ Área VIP exclusiva',
            '⭐ Barra premium ilimitada',
            '⭐ Meet & Greet con DJs',
            '⭐ Merchandise exclusivo',
            '⭐ Acceso prioritario'
          ],
          isPopular: true
        },
        {
          id: 'early-bird',
          name: 'Early Bird',
          description: 'Entrada con descuento especial. Solo disponible por tiempo limitado.',
          price: 80,
          currency: 'LUNAR',
          originalPrice: 100,
          discount: 20,
          available: 100,
          sold: 75,
          benefits: [
            '✅ Acceso al evento',
            '✅ Área general',
            '💰 Precio especial'
          ],
          isPopular: false,
          isLimited: true
        },
        {
          id: 'group',
          name: 'Pack Grupal (4 personas)',
          description: 'Ideal para ir con amigos. Incluye 4 entradas generales con descuento.',
          price: 360,
          currency: 'LUNAR',
          originalPrice: 400,
          discount: 10,
          available: 25,
          sold: 10,
          benefits: [
            '✅ 4 entradas generales',
            '💰 Descuento grupal',
            '✅ Acceso al evento'
          ],
          isPopular: false,
          isGroup: true
        }
      ];

      setEvent(mockEvent);
      setTicketOptions(mockTicketOptions);
    } catch (error) {
      console.error('Error cargando evento:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadLunarBalance = async () => {
    if (lunarTokenContract && account) {
      try {
        const balance = await lunarTokenContract.balanceOf(account);
        setLunarBalance(balance.toString());
      } catch (error) {
        console.error('Error cargando balance:', error);
      }
    }
  };

  const handleQuantityChange = (ticketId, quantity) => {
    setSelectedTickets(prev => {
      if (quantity === 0) {
        const newState = { ...prev };
        delete newState[ticketId];
        return newState;
      }
      return { ...prev, [ticketId]: quantity };
    });
  };

  const getTotalPrice = () => {
    return Object.entries(selectedTickets).reduce((total, [ticketId, quantity]) => {
      const ticket = ticketOptions.find(t => t.id === ticketId);
      return total + (ticket ? ticket.price * quantity : 0);
    }, 0);
  };

  const getTotalItems = () => {
    return Object.values(selectedTickets).reduce((sum, qty) => sum + qty, 0);
  };

  const handleAddToCart = () => {
    if (getTotalItems() === 0) {
      alert('Selecciona al menos un ticket');
      return;
    }
    setShowCart(true);
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
          <p>Cargando evento...</p>
        </div>
        <Navigation />
      </div>
    );
  }

  if (!event) {
    return (
      <div className={styles.container}>
        <div className={styles.errorContainer}>
          <div className={styles.errorIcon}>❌</div>
          <p>Evento no encontrado</p>
          <button onClick={() => router.push('/tickets')} className={styles.backButton}>
            Volver a Tickets
          </button>
        </div>
        <Navigation />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button onClick={() => router.push('/tickets')} className={styles.backButton}>
          ← Volver
        </button>
        <h1 className={styles.headerTitle}>Seleccionar Tickets</h1>
      </header>

      <main className={styles.main}>
        <EventHeader event={event} />

        <div className={styles.content}>
          <div className={styles.ticketsSection}>
            <div className={styles.sectionHeader}>
              <h2>Opciones de Tickets</h2>
              <p className={styles.sectionSubtitle}>
                Selecciona la cantidad de tickets que deseas comprar
              </p>
            </div>

            <div className={styles.ticketOptionsGrid}>
              {ticketOptions.map((option) => (
                <TicketOption
                  key={option.id}
                  option={option}
                  quantity={selectedTickets[option.id] || 0}
                  onQuantityChange={(qty) => handleQuantityChange(option.id, qty)}
                  lunarBalance={parseFloat(lunarBalance) / 1e18}
                />
              ))}
            </div>
          </div>

          <div className={styles.sidebar}>
            <div className={styles.cartSummary}>
              <h3>Resumen</h3>
              <div className={styles.summaryContent}>
                {getTotalItems() === 0 ? (
                  <p className={styles.emptyCart}>
                    Selecciona tickets para ver el resumen
                  </p>
                ) : (
                  <>
                    <div className={styles.summaryItems}>
                      {Object.entries(selectedTickets).map(([ticketId, quantity]) => {
                        const ticket = ticketOptions.find(t => t.id === ticketId);
                        if (!ticket) return null;
                        return (
                          <div key={ticketId} className={styles.summaryItem}>
                            <span>{ticket.name} x{quantity}</span>
                            <span>{(ticket.price * quantity).toFixed(2)} LUNAR</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className={styles.summaryTotal}>
                      <span>Total:</span>
                      <span className={styles.totalAmount}>
                        {getTotalPrice().toFixed(2)} LUNAR
                      </span>
                    </div>
                    <StockCounter
                      totalItems={getTotalItems()}
                      availableTickets={ticketOptions.reduce((sum, opt) => {
                        const qty = selectedTickets[opt.id] || 0;
                        return sum + (opt.available - opt.sold - qty);
                      }, 0)}
                    />
                    <button
                      onClick={handleAddToCart}
                      className={styles.addToCartButton}
                      disabled={getTotalItems() === 0}
                    >
                      Agregar al Carrito ({getTotalItems()})
                    </button>
                  </>
                )}
              </div>
            </div>

            {account && (
              <div className={styles.balanceCard}>
                <h4>Tu Balance</h4>
                <p className={styles.balanceAmount}>
                  {(parseFloat(lunarBalance) / 1e18).toFixed(2)} LUNAR
                </p>
                {getTotalPrice() > parseFloat(lunarBalance) / 1e18 && (
                  <p className={styles.insufficientBalance}>
                    ⚠️ Balance insuficiente
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {showCart && (
        <TicketCart
          event={event}
          selectedTickets={selectedTickets}
          ticketOptions={ticketOptions}
          totalPrice={getTotalPrice()}
          onClose={() => setShowCart(false)}
          onCheckout={() => {
            setShowCart(false);
            router.push('/tickets/checkout');
          }}
        />
      )}

      <Navigation />
    </div>
  );
}

