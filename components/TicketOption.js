import { useState } from 'react';
import styles from '../styles/TicketOption.module.css';

export default function TicketOption({ option, quantity, onQuantityChange, lunarBalance }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const canAfford = lunarBalance >= option.price;
  const isSoldOut = option.available <= 0;
  const isLowStock = option.available <= 10 && option.available > 0;

  const handleIncrement = () => {
    if (option.available > quantity) {
      onQuantityChange(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 0) {
      onQuantityChange(quantity - 1);
    }
  };

  return (
    <div className={`${styles.card} ${option.isPopular ? styles.popular : ''} ${isSoldOut ? styles.soldOut : ''}`}>
      {option.isPopular && (
        <div className={styles.popularBadge}>⭐ Más Popular</div>
      )}

      {option.isLimited && (
        <div className={styles.limitedBadge}>⏰ Oferta Limitada</div>
      )}

      <div className={styles.header}>
        <h3 className={styles.title}>{option.name}</h3>
        <div className={styles.priceSection}>
          {option.originalPrice && (
            <span className={styles.originalPrice}>
              {option.originalPrice} LUNAR
            </span>
          )}
          <span className={styles.price}>
            {option.price} LUNAR
          </span>
          {option.discount > 0 && (
            <span className={styles.discount}>-{option.discount}%</span>
          )}
        </div>
      </div>

      <p className={styles.description}>{option.description}</p>

      <div className={styles.benefits}>
        {option.benefits.slice(0, isExpanded ? option.benefits.length : 3).map((benefit, index) => (
          <div key={index} className={styles.benefit}>
            {benefit}
          </div>
        ))}
        {option.benefits.length > 3 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={styles.toggleBenefits}
          >
            {isExpanded ? 'Ver menos' : `Ver ${option.benefits.length - 3} más`}
          </button>
        )}
      </div>

      <div className={styles.availability}>
        {isSoldOut ? (
          <div className={styles.soldOutMessage}>❌ Agotado</div>
        ) : (
          <>
            {isLowStock && (
              <div className={styles.lowStockWarning}>
                ⚠️ Solo {option.available} disponibles
              </div>
            )}
            <div className={styles.stockInfo}>
              {option.available} disponibles
            </div>
          </>
        )}
      </div>

      {!canAfford && !isSoldOut && (
        <div className={styles.insufficientBalance}>
          ⚠️ Balance insuficiente (necesitas {option.price} LUNAR)
        </div>
      )}

      <div className={styles.quantitySelector}>
        <button
          onClick={handleDecrement}
          disabled={quantity === 0 || isSoldOut}
          className={styles.quantityButton}
          aria-label="Disminuir cantidad"
        >
          −
        </button>
        <span className={styles.quantity}>{quantity}</span>
        <button
          onClick={handleIncrement}
          disabled={quantity >= option.available || isSoldOut}
          className={styles.quantityButton}
          aria-label="Aumentar cantidad"
        >
          +
        </button>
      </div>

      {quantity > 0 && (
        <div className={styles.subtotal}>
          Subtotal: {(option.price * quantity).toFixed(2)} LUNAR
        </div>
      )}
    </div>
  );
}

