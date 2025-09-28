import { CustomLoading } from "@/core/CustomLoading";
import GameBoardCore from "@/core/GameBoardCore";
import { 
    ArcRotateCamera, 
    HemisphericLight, 
    MeshBuilder, 
    Scene, 
    Vector3 
} from "@babylonjs/core";
import * as GUI from "@babylonjs/gui";
import "@babylonjs/loaders/glTF";

export class GameBoard extends GameBoardCore {
    public state: "menu" | "playing" | "paused" = "menu";

    private _menuScene?: Scene;
    private _playScene?: Scene;

    constructor(canvasId: string) {
        super(canvasId);
    }

    public setState(newState: "menu" | "playing" | "paused") {
        this.state = newState;
        console.log("State changed to:", this.state);

        if (newState === "menu" && this._menuScene) {
            this._currentActiveScene = this._menuScene;
        } else if (newState === "playing" && this._playScene) {
            this._currentActiveScene = this._playScene;
        }
    }

    public async createMenuScene(): Promise<Scene | undefined> {
        if (!this._engine) return;

        const menuScene = new Scene(this._engine);

        // Camera
        const camera = new ArcRotateCamera("menuCamera", Math.PI / 2, Math.PI / 4, 6, Vector3.Zero(), menuScene);
        camera.attachControl(this._canvas, true);

        // Light
        const light = new HemisphericLight("menuLight", new Vector3(1, 1, 0), menuScene);
        light.intensity = 0.9;

        // Simple box
        const box = MeshBuilder.CreateBox("menuBox", { size: 2 }, menuScene);
        box.position.y = 1;

        // Ground
        MeshBuilder.CreateGround("menuGround", { width: 6, height: 6 }, menuScene);

        // GUI
        const advancedTexture = GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI", true, menuScene);

        const button = GUI.Button.CreateSimpleButton("playButton", "Play Game");
        button.width = "200px";
        button.height = "50px";
        button.color = "white";
        button.cornerRadius = 20;
        button.background = "green";
        button.onPointerUpObservable.add(() => {
            this.setState("playing");
        });

        advancedTexture.addControl(button);

        this._menuScene = menuScene;
        return menuScene;
    }

    public async createPlayScene(): Promise<Scene | undefined> {
        if (!this._engine) return;

        const playScene = new Scene(this._engine);

        // Camera
        const camera = new ArcRotateCamera("playCamera", Math.PI / 2, Math.PI / 3, 8, Vector3.Zero(), playScene);
        camera.attachControl(this._canvas, true);

        // Light
        const light = new HemisphericLight("playLight", new Vector3(0, 1, 0), playScene);
        light.intensity = 1;

        // Sphere in play scene
        const sphere = MeshBuilder.CreateSphere("sphere", { diameter: 2 }, playScene);
        sphere.position.y = 1;

        this._playScene = playScene;
        return playScene;
    }

    public render(): void {
        if (!this._engine) return;
        this._engine.runRenderLoop(() => {
            this._currentActiveScene?.render();
        });
    }

    public async start() {
        if (!this._engine) return;

        this._engine.loadingScreen = new CustomLoading("Loading assets...");
        this._engine.displayLoadingUI();

        // Create both scenes
        await this.createMenuScene();
        await this.createPlayScene();

        // Start with menu scene
        this.setState("menu");

        this._engine.hideLoadingUI();

        this.render();
    }
}
