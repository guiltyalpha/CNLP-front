import {Icon, Modal} from "@components";
import * as React from "react";
import {FC, useState} from "react";
import {InitStep} from "@pages/login/components/init-step";
import st from './complete-tasks-popup.module.css'
import Quest2 from "./components/quest-2";
import classNames from "classnames";

interface IProps {
    isOpen: boolean;
}

const CompleteTasksPopup: FC<IProps> = ({isOpen}) => {

    //States
    const [step, setStep] = useState<number>(0);

    const handleAuth = async () => {
        await new Promise(() => {
            console.log(1)
        })
    }

    return <Modal isOpen={isOpen} isCloseIcon handleClose={console.log}>
        <div className={st.wrapper}>
            <div className={st.header}>
                <Icon name={'chevron-left'}/>
                <Icon name={'close-icon'}/>
            </div>
            <div className={st.container}>
                <div className={st.steps}>
                    <span className={classNames({
                        [st.passed]: step > 0,
                        [st.current]: step === 0
                    }, st.step, 'c-font-12-12')}>
                        Task 1
                    </span>

                    <span className={classNames({
                        [st.passed]: step > 1,
                        [st.current]: step === 1
                    }, st.step, 'c-font-12-12')}>
                        Task 2
                    </span>

                    <span className={classNames({
                        [st.passed]: step > 2,
                        [st.current]: step === 2
                    }, st.step, 'c-font-12-12')}>
                        Finish
                    </span>
                </div>
                {
                    step === 0 && <InitStep handleAuth={handleAuth}/>
                }

                {
                    step === 1 && <Quest2/>
                }
            </div>
        </div>
    </Modal>
}

export default CompleteTasksPopup