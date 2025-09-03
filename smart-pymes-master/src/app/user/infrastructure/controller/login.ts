import {Router} from "express";
import {Dto} from "../../../employee/infrastructure/controller/dto";
import {LoginUseCase} from "../../application/login.use-case";

export const loginRouter = Router();

loginRouter.post('/login',async (req,res)=>{
    console.log(req.body);
    try {
        const use_case = new LoginUseCase();
        await use_case.execute({
            username: req.body.username,
            password: req.body.password,
        })
        return res.status(200).json(Dto.success('Tenes acceso'))
    }catch (error) {
        res.status(401).send(Dto.error('No tenes acceso'));
    }

})