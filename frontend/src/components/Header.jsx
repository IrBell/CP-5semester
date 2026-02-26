import React from 'react'

const Header = ({ currentUser, onLogout }) => {
    return (
        <header>
            {currentUser && (
                <div>
                    <span>Hello, {currentUser.username}</span>
                    <button className="exitButton"
                        onClick={onLogout}
                    >
                        Exit
                    </button>
                </div>
            )}
        </header>
    );
};

export default Header;