import { useState } from "react";
import './styles.css';
import { Button } from "react-bootstrap";
import "./App.css";

function Square({ id, player }) {
    const [mount, setMount] = useState(true);

    function toggle() {
        setMount(!mount)
    }
    return (<>{mount && <Button onClick={toggle}>+</Button>}</>
    )
}

export default function App() {
    const [player, setPlayer] = useState(0);

    function rendersquare(id) {
        return <Square id={id} player={player}></Square>
    }
    return (
        <>
            <div className="game-board" onClick={e => { setPlayer((player + 1) % 2) }}>
                <div className="grid-row" >
                    <div> {rendersquare(0)}</div>
                    <div>{rendersquare(1)}</div>
                    <div>{rendersquare(3)}</div>
                </div>
              
            </div>
        </>)
}

