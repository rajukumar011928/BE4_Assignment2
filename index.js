const {initaizationDataBase} =  require("./db/db.connection")
const express = require("express")
const app = express()
app.use(express.json())
const Recipe = require("./models/recipe.models")
initaizationDataBase()

async function createNewData(newValue){
    try{
        const recipeData =  new Recipe(newValue)
    const saveData = await recipeData.save()

    return saveData
    }catch(error){
       throw error
    }
    
}

app.post("/recipes", async (req, res) => {
    try{
        const newData = await createNewData(req.body)

    if(!newData.title || !newData.author || !newData.difficulty || !newData.prepTime || !newData.cookTime || !newData.ingredients || !newData.instructions || !newData.imageUrl ){
        res.status(400).json({error: "All field are required"})
    }else{
        res.status(201).json({message: "new data created successfully", recipe: newData})
    }
    }catch(error){
        res.status(500).json({error: "failed to add recipe "})
    }
    

    
})

async function getAllData(){
try{
    const getValue = await Recipe.find()
    return getValue

}catch(error){
    throw error
}
}

app.get("/recipes", async (req, res) => {
    try{
        const getData = await getAllData()
        if(getData){
            res.status(200).json({message: "get all the data successfully", recipe: getData})
        }else{
            res.status(404).json({error: "not found"})
        }

    }catch(error){
        res.status(500).json({error: "Failed to fetch data"})
    }
})

// async function getDataByTitle(getdata){
//     try{
//         const getDetails = await Recipe.findOne({title:getdata})
//         return getDetails

//     }catch(error){
//         throw error
//     }
// }
// app.get("/recipes/title/:titleName", async (req, res) => {
//     try{
//         const getValue = await getDataByTitle(req.params.titleName)

//         if(getValue.length != 0){
//             res.status(200).json({message: "get details by title successfully ", recipe: getValue})
//         }else{
//             res.status(404).json({error: "not found"})
//         }

//     }catch(error){
//         res.status(500).json({error: "Failed to fetch data"})
//     }
// })

async function getByAuthor(getAuthor){
try{
    const getValue = await Recipe.findOne({author: getAuthor})
    return(getValue)

}catch(error){
    throw error
}
}

app.get("/recipes/author/:authorName", async (req, res) => {
    try{
        const getData = await getByAuthor(req.params.authorName)

        if(getData.length != 0){
            res.status(200).json({message: "get data successfully", recipe: getData})
        }else{
            res.status(404).json({error: "Not Found"})
        }

    }catch(error){
        res.status(500).json({error: "Failed to fetch data"})
    }
})

async function getEasy(dataValue){
    try{
        const getDifficulty = await Recipe.find({difficulty: dataValue})
        return getDifficulty

    }catch(error){
        throw error
    }
}

app.get("/recipes/difficulty/:difficultyValue", async (req, res) => {
    try{
        const difficultyLevel = await getEasy(req.params.difficultyValue)

        if(difficultyLevel.length != 0){
            res.status(200).json({message: "get the value successfully", recipe: difficultyLevel})

        }else{
            res.status(404).json({error: "Not Found"})
        }

    }catch(error){
        res.status(500).json({error: "Failed to fetch data"})
    }
})

async function updateById(id, value){
try{
    const updateValue = await Recipe.findByIdAndUpdate(id ,  value, {new: true})
    return updateValue
}catch(error){
    console.error("Update Error:", error.message)
    throw error
}
}


app.post("/recipes/:id", async (req, res) => {
    
    try{
        const getUpdate = await updateById(req.params.id, req.body)
        
        if(getUpdate){
            res.status(200).json({message: "update successfully", receipe: getUpdate})
        }else{
            res.status(404).json({error: "Recipe not found"})
        }

    }catch(error){
        res.status(500).json({error: "Failed to fetch data"})
    }
})

async function getUpdateData(titleValue, updateData){
    try{
        const updateValue = await Recipe.findOneAndUpdate({title: titleValue}, updateData, {new: true})
       console.log("title", titleValue)
       console.log("update value:",updateData )
        return updateValue

    }catch(error){
        console.error(error.message)
throw error
    }
}

app.post("/recipes/title/:titleName", async (req, res) => {
    console.log("its running")
    try{
        
        const getUpdate = await getUpdateData(req.params.titleName, req.body)
        
       console.log("update value:",getUpdate )

        if(getUpdate){
            res.status(200).json({message: "updated successfully", recipe: getUpdate})
        }else{
           res.status(404).json({error: "Recipe not found"})
        }

    }catch(error){
          console.error("Route Error:", error.message)
        res.status(500).json({error: "Failed to fetch data"})
    }
})

async function deleteById(deletedId){
    try{
        const getDeleted = await Recipe.findByIdAndDelete(deletedId)
        return getDeleted

    }catch(error){
        throw error
    }
}

app.delete("/recipes/:deleteId", async (req, res) => {
    try{
        const deletedData = await deleteById(req.params.deleteId)

        if(deletedData){
            res.status(200).json({message: "deleted successfully", recipes: deletedData})
        }else{
            res.status(404).json({error: "Recipe not found"})
        }

    }catch(error){
        res.status(500).json({error: "Failed to fetch"})
    }
})


const PORT = 3000

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`)
})