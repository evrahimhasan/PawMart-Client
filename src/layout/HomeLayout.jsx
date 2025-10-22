import React from 'react';
import { Outlet } from 'react-router';

const HomeLayout = () => {
    return (
        <div>
            <header>

            </header>

            <main>
                <section className='left'>

                </section>
                <section className='main'>
                    <Outlet></Outlet>
                </section>
                <section className='right'>

                </section>
            </main>

            <footer>

            </footer>
        </div>
    );
};

export default HomeLayout;