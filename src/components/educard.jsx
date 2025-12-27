
export default function Educard(){
    return(
        <div className="educard">
            <Profilepic/>
        <div className="nameanddetail">
        <h3 className="name">avni</h3>
        <h5 className="detail">cheers</h5>
    </div>
    <div className="optionicon">:::</div>
</div>
    )
}
export function Profilepic(){
    return(<img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png" alt="" className="profilepic" />
);
}