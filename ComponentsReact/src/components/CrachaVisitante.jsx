export default function CrachaVisitante({ nome, acesso }) {
    return (
        <div style={{border: "1px solid black", padding: "16px", borderRadius: "8px"}}>
            <h1>{nome}</h1>
            <p>Nivel de acesso: {acesso}</p>
        </div>
    )
}