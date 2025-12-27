export default function Card(props){
    return(
        <div className="card">
            <div className="top">
                <img src={props.companyLogo} alt={props.companyName} />
                <div className="save">save</div>
            </div>
            <div className="center">
                <h2 className="amazon">{props.companyName}</h2>
                <h1>{props.post}</h1>
                <button>{props.tag1}</button>
                <button>{props.tag2}</button>
            </div>
            <div className="bottom">
                <h3>{props.salaryUsdPerHour}$/hr</h3>
                 <button className="apply">apply now</button>   
            </div>
        </div>
    );
}