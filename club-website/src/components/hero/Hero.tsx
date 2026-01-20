import { Terminal } from '../widgets/Terminal';

export const Hero: React.FC = () => {
    return (
        <>
            <Terminal />
            <div className="center-stage">
                <pre className="ascii-title">
                    {`                         _____                                                        
    _____           _____\    \\        _____         ____________             _____   
  /      |_        /    / |    |  _____\\    \\_      /            \\       _____\\    \\  
 /         \\      /    /  /___/| /     /|     |    |\\___/\\  \\\\___/|     /    / \\    | 
|     /\\    \\    |    |__ |___|//     / /____/|     \\|____\\  \\___|/    |    |  /___/| 
|    |  |    \\   |       \\     |     | |_____|/           |  |      ____\\    \\ |   || 
|     \\/      \\  |     __/ __  |     | |_________    __  /   / __  /    /\\    \\|___|/ 
|\\      /\\     \\ |\\    \\  /  \\ |\\     \\|\\        \\  /  \\/   /_/  ||    |/ \\    \\      
| \\_____\\ \\_____\\| \\____\\/    || \\_____\\|    |\\__/||____________/||\\____\\ /____/|     
| |     | |     || |    |____/|| |     /____/| | |||           | /| |   ||    | |     
 \\|_____|\\|_____| \\|____|   | | \\|_____|     |\\|_|/|___________|/  \\|___||____|/      
                        |___|/         |____/                                         `}
                </pre>

                <div className="bracket-frame">
                    <span className="br-tl"></span><span className="br-tr"></span>
                    <span className="br-bl"></span><span className="br-br"></span>
                </div>

                {/* Reverted to original .action-bar class for styling consistency */}
                <div className="action-bar">
                    <button>JOIN US</button>
                </div>
            </div>
        </>
    );
};
