import React from 'react'
import commands from '../../commands'

const groups = [...new Set(commands.map(command => command.group))]

function Home() {
    return (
        <div className="no-gutter">

            <header className="bg-secondary">
                <nav className="container d-flex flex-wrap justify-content-between align-items-center py-3 gap-3">
                    <a className="d-flex align-items-center text-decoration-none" href="#commands">
                        <img className="img-fluid rounded-circle" src={`${process.env.PUBLIC_URL}/aks.png`} width="64" height="64" alt="" />
                        <h1 className="text-black handwriting mx-3 mb-0">AKS Bot</h1>
                    </a>
                    <div className="d-flex gap-4">
                        <a className="text-black h3 mb-0" href="#commands">Docs</a>
                        <a className="text-black h3 mb-0" href="https://github.com/AngKS/AKS">Source</a>
                    </div>
                </nav>
            </header>

            <main className="container py-5">
                <p className="lead">
                    AKS is a Discord bot with slash commands for messages, games, koins, study sessions and music.
                    Each command below is registered in <code className="text-body">dataHandler.js</code> and handled in <code className="text-body">slashCommands/</code>.
                </p>

                <section id="commands">
                    <h2 className="my-4">Slash commands</h2>
                    {groups.map(group => (
                        <section key={group} className="mb-5" aria-labelledby={`group-${group}`}>
                            <h3 id={`group-${group}`} className="h5 text-uppercase text-secondary">{group}</h3>
                            <div className="row g-3">
                                {commands.filter(command => command.group === group).map(command => (
                                    <div className="col-12 col-md-6" key={command.name}>
                                        <article className="card h-100 shadow-sm">
                                            <div className="card-body">
                                                <h4 className="h5 card-title">
                                                    <code className="text-body">/{command.name}</code>
                                                    {command.status && <span className="badge bg-warning text-dark ms-2">{command.status}</span>}
                                                </h4>
                                                {command.options.length > 0 && (
                                                    <p className="small mb-2">
                                                        Option{command.options.length > 1 ? 's' : ''}:{' '}
                                                        {command.options.map(option => (
                                                            <span key={option.name}>
                                                                <code className="text-body">{option.name}</code> ({option.type}{option.required ? ', required' : ', optional'})
                                                            </span>
                                                        ))}
                                                    </p>
                                                )}
                                                <p className="card-text mb-0">{command.text}</p>
                                            </div>
                                        </article>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </section>
            </main>

            <footer className="container pb-4 small text-secondary">
                Commands are registered per server when the bot starts. The bot responds only while it is running.
            </footer>

        </div>
    )
}

export default Home
