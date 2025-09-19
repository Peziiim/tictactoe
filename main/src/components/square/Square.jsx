import style from './square.module.css'

export function Square({ value, onSquareClick }) {
  return (
    <button className={style.block} 
       onClick={onSquareClick}>
        <img 
            className={style.imgSquare}
            src={value}>
        </img>
    </button>
  );
}