
export default function Final({cnt,clicking}){
    return(
        <>
        <div>
            <h1>hello bro, what is up</h1>
            <button className="button" onClick={clicking}>clicking {cnt}th time</button>
        </div>
        </>
    );
}