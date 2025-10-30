function Pokedex({ className }) {
    return (
        <div
            id='pokedex'
            className={className}
        >
            {[].map(p => 
                <img 
                    key={p.name} 
                    src={p.src}
                    alt={p.name}
                />
            )}
        </div>
    )
}

export default Pokedex