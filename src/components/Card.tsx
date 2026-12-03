import './Card.css';

type CardProps = {
    title: string;
    price: number;
    count: number;
    image: string;
    onAdd: () => void;
}


function Card({ title, price, count, image, onAdd }: CardProps ) {

    return (
        <div className="card">
            <img src={image} alt={title} className="card__image" />
            <h2>{title}</h2>
            <p>{price} ₽</p>
            <button onClick={onAdd}>
                {count === 0 ? 'В корзину' : `В корзине: ${count}`}
            </button>
        </div>
    );
}

export default Card;