import classes from "./3DBackground.module.css";



const ThreeDBackground = () => {


    return (
        <div className={classes.background3d} aria-hidden="true">
            <div className={classes.ambientGlow} />
            <div className={classes.gridPlane} />
            <div className={classes.ringOne} />
            <div className={classes.ringTwo} />
            <div className={classes.panelOne} />
            <div className={classes.panelTwo} />
            <div className={classes.panelThree} />
            <div className={classes.lightBeam} />
        </div>

    )
}

export default ThreeDBackground;
