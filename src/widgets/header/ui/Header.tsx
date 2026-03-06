import { useState } from "react";
import {useFilter} from "../../../features/filter/model/useFilter.ts";
import {FilterModal} from "../../../features/filter/ui/modalFilter.tsx";
import styles from './header.module.scss'
import Menu from  '../../../shared/assets/icons/menu.svg?react';
import Logo from  '../../../shared/assets/icons/logo.png';
import FilterIcon from '../../../shared/assets/icons/filterIcon.svg?react';


export const Header = () => {



    return (
        <>
            <header className={styles.header}>
                <div className={styles.container1}>
                    <button onClick={() => console.log('clicked')}><Menu/></button>
                    <img
                        src={Logo}
                        alt="logo"
                    />
                </div>
                <div className={styles.container2}>
                    <span>Поиск</span>
                    <button onClick={() => setIsOpen(true)}><FilterIcon/></button>
                </div>


            </header>


        </>
    );
};







