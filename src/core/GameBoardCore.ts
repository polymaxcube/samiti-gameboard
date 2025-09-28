// import SceneManager from "@/core/SceneManager";

import { Engine, HavokPlugin, Nullable, RecastJSPlugin, Scene, Vector3 } from "@babylonjs/core";
import HavokPhysics from "@babylonjs/havok";

import Recast from "recast-detour";

export let recastModule: any;

declare global {
  interface Window {
    Recast: any;
  }
}

export { };

export default abstract class GameBoardCore {
    public _canvasId: string;
    public _canvas!: Nullable<HTMLCanvasElement>;
    public _engine?: Engine;

    public _hkPlugin?: HavokPlugin | undefined;
    public _navigationPlugin?: RecastJSPlugin;
    public _currentActiveScene?: Scene;
    
    constructor(canvasId: string) {
        if (!canvasId) throw new Error("Canvas Name not found!");
        this._canvasId = canvasId;

        if (!this._canvasId) throw new Error("Canvas not found!");

        try {
            this.initializeEngine();
            this.resizeWindow();


        } catch (error) {
            console.log(error)
        }
    }

    public async initRecastNavigation() {

        if(import.meta.env.DEV) {
            const recast = await Recast(); // load Recast
            if (typeof window !== 'undefined') {
                (window as any).Recast = recast;
            }     
            this._navigationPlugin = new RecastJSPlugin(recast); // safe to use here
        }

        if(import.meta.env.PROD) {
            const RecastFactory = (window as any).Recast;

            const recast = await RecastFactory({
                locateFile: () => '/recast.wasm',
            });

            // const recast = await Recast(); // load Recast
            if (typeof window !== 'undefined') {
                (window as any).Recast = recast;
            }        
            this._navigationPlugin = new RecastJSPlugin(recast); // safe to use here
        }

        // this._navigationPlugin.setWorkerURL("workers/navMeshWorker.js");

    }

    public async initializePhysicsPlugin() {

        try {
            const havokInstance = await HavokPhysics();
            this._hkPlugin = new HavokPlugin(true, havokInstance);
            this._currentActiveScene?.enablePhysics(new Vector3(0, -9.81, 0), this._hkPlugin);

            if(this._currentActiveScene?.enablePhysics()) {
                return true;
            } else {
                return false;
            }

        } catch (error) {
            console.log(`Physics Setup: ${error}`);
            return false;
        }
    }

    public initializeEngine() {
        const canvas = document.getElementById(this._canvasId) as HTMLCanvasElement;
        this._canvas = canvas;

        if (!this._canvas) {
            console.error(`Canvas with id "${canvas}" not found.`);
            return;
        }

        this._engine = new Engine(canvas, true, {
            doNotHandleContextLost: true,
        });

        // this._engine?.displayLoadingUI();

    }

    public async update() {

    }

    public resizeWindow() {
        if (typeof window !== "undefined") {
            window.addEventListener("resize", () => {
                if (this._engine) {
                    this._engine.resize();
                } else {
                    console.error("Engine is not initialized!");
                }
            });
        } else {
            console.error("Window object is not available. This code is likely not running in a browser.");
        }
    }

    abstract start(): void; 

    abstract render(): void; 
}