import styles from './Cat.module.css'

export default function Cat(props){
    return(
        <>
            <h2 className={styles.title}>{props.title}</h2>
            <p>
                Cats are graceful and independent animals that have been living alongside humans for thousands of years. Known for their agility, curiosity, and playful behavior, cats are both entertaining and comforting companions. They come in a variety of breeds, colors, and patterns, each with unique personalities—from affectionate lap cats to more reserved and independent types. Cats are also valued for their hunting skills, keeping homes free of pests, and their soothing presence, often providing emotional comfort to their owners. Their combination of elegance, mystery, and affection has made them one of the most popular pets worldwide.
            </p>
        </>
    )   
}