import { DELIVERY } from "../../lib/siteContent";
import styles from "./DeliverySection.module.css";

export default function DeliverySection() {
  return (
    <section className={styles.delivery} id="delivery" aria-labelledby="delivery-title">
      <h2 id="delivery-title">
        You will not <span>wait months.</span>
      </h2>
      <ol>
        {DELIVERY.map(({ time, title, body }) => (
          <li key={time}>
            <p className={styles.bar}>{time}</p>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
