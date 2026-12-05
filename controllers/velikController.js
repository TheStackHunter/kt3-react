import Velik from "../models/Velik.js"
import fileService from "../services/fileService.js"

class VelikContoller {
  async CreateVelik(req, res) {
    try {
      let fileName = null

       if (req.files && req.files.images) {
        fileName = await fileService.saveFile(req.files.images);
      }
      const {
        model,
        type,
        pricePerHour,
        images,
        status
      } = req.body

      const newVelik = await Velik.create ({
        model,
        type,
        pricePerHour,
        images: fileName, 
        status
      })
      res.status(200).json(newVelik)
    } catch (err) {
      res.status(500).json("Ошибка при добавлении велика " + err)
    }
  }

  async getVeliks(req, res) {
    try {
      const veliks = await Velik.find()
      res.json(veliks)
      console.log(veliks);
    } catch (err) {
      console.log("Ошибка при получении велика" + err);
      
    }
  }

  async getVeliks1(req, res) {
    try {
      const { id } = req.params

      
      const veliks = await Velik.findById(id)
      res.json(veliks)
      console.log(veliks);
    } catch (err) {
      console.log("Ошибка при получении велика" + err);
      
    }
  }

  async deleteVeliks(req, res) {
    try {
      const { id } = req.params
      console.log(id)
      const velik = await Velik.findByIdAndDelete(id);
      res.send("Велик удален!")
    } catch (err) {
      console.log("Ошибка при удалении товара");
      
    }
  }

  async patchVeliks(req, res) {
    try {
      const { id } = req.params
      const {
        model,
        type,
        pricePerHour,
        images,
        status
      } = req.body
      const updateVelik = await Velik.findByIdAndUpdate(id, {
        model,
        type,
        pricePerHour,
        images,
        status
      })

      if (!updateVelik) {
        return res.status(404).send("Такого велика не существует")
      }
      res.send("Велик успешно изменен!")
    } catch (err) {
      console.log("Ошибка, не удалось выполнить команду: " + err);
      res.status(500).send("Ошибка сервера при обновлении")
    }
  }
}

export default new VelikContoller();
