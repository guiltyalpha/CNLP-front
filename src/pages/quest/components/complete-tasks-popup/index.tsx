import {Icon, Modal} from "@components";
import {FC, useState} from "react";
import {InitStep} from "@pages/login/components/init-step";
import st from './complete-tasks-popup.module.css'
import * as React from "react";
import {Quest2} from "@pages/quest/components/complete-tasks-popup/components/quest-2/quest-2";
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
                        passed: step > 0,
                        current: step === 0
                    }, st.step, 'c-font-12-12')}>
                        Quest 1 -
                    </span>

                    <span className={classNames({
                        passed: step > 1,
                        current: step === 1
                    }, st.step, 'c-font-12-12')}>
                        Quest 2 -
                    </span>

                    <span className={classNames({
                        passed: step > 2,
                        current: step === 2
                    }, st.step, 'c-font-12-12')}>
                        Reward
                    </span>
                </div>
                <Quest2/>
                {/*<InitStep handleAuth={handleAuth}/>*/}
            </div>
        </div>
    </Modal>
}

export default CompleteTasksPopup