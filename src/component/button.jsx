import './button.css'
function Button({data, onClick}){
    console.log(onClick)
    return(
        <button onClick={onClick} className={`btn ${data.cl}`} >{ data.text}</button>
    )
}
export default Button;