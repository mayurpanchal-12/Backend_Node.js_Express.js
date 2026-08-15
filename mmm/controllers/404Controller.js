let error = (req, resp , next)=>{
  resp.status(404).send("wrong")
};

module.exports = error;