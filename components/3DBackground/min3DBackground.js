import classes from "./3DBackground.module.css";




const Min3DBackground = () => {


    return (
        <div style={{ zIndex: "-1" }}>
            <div className={classes.background3d} aria-hidden="true">
                <div className={classes.ambientGlow} />
                <div className={classes.gridPlane} />
            </div>
        </div>
    )
};

export default Min3DBackground;
