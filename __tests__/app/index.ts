import Spear from "../../src/lib";
import { getAdapter } from "./adapter";

const { adapter } = getAdapter();

const app = new Spear({
    logger : true,
    adapter,
    controllers: {
        folder : `${__dirname}/modules/*`,
        name:/controller\.(ts|js)$/i
    }
})
.compileRoutes({
  exportName : 'app',
  controller : {
    folder : `${__dirname}/modules/*`,
    name :  /controller\.(ts|js)$/i,  
  }
})
.useGlobalPrefix('api')
.useBodyParser()
.useFileUpload()

export { app };