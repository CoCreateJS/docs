
/**
@value_start
CoCreate.db.execute({
    method: ''
  array: "test123",
  object: "object",
  object:{
      example: “some example can be html json etc”,
      description:  “update documnets if object does not exist otherwise create”
  },
})
@value_end
*/



/**
 @value_start
CoCreate.db.execute({
    method: "",
  array: "test123",
  object: "object",
  element: “xxxx”,
  metaData: "xxxx",
  exclude_fields: [] 
})
@value_end
*/


/**
 * @value_start
CoCreate.db.execute({
  namespace: '',
  room: '',
  broadcast: true/false,
  broadcastSender: true/false,
  
  execute: 'db.object.delete'
  array: "module",
  object: {_id: ""},
  element: “xxxx”,
  metadata: "xxxx"
})
@value_end
*/
