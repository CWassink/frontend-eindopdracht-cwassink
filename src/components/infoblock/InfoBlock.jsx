import './InfoBlock.css';

function InfoBlock({ image, alt, title, text, reverse }) {
    return (
        <article className={`info-block ${reverse ? 'info-block-reverse' : ''}`}>
            <img src={image} alt={alt} />
            <div className="info-block-text">
                <h2>{title}</h2>
                <p>{text}</p>
            </div>
        </article>
    );
}

export default InfoBlock;
