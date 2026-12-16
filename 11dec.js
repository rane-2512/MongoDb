company> show collections
Department
employee

company> db.Department.insertOne({Id:101,Name:"tanvi"})
{
  acknowledged: true,
  insertedId: ObjectId('6b1b884419444847db0becfc')
}

company> db.Department.find()
[
  { _id: ObjectId('6b1b884419444847db0becfc'), Id: 101, Name: 'tanvi' }
]
company> db.Department.insertOne({Id:101,Name:"MCA"})
{
  acknowledged: true,
  insertedId: ObjectId('6b1b897c19444847db0becfd')
}
company> db.Department.find()
[
  { _id: ObjectId('6b1b884419444847db0becfc'), Id: 101, Name: 'tanvi' },
  { _id: ObjectId('6b1b897c19444847db0becfd'), Id: 101, Name: 'MCA' }
]
company> db.employee.insertMany([{Id:101,Name:"raj"},{Id:102,Name:"shree"},{Id:103,Name:"aditya"}])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b1b8b2919444847db0becfe'),
    '1': ObjectId('6b1b8b2919444847db0becff'),
    '2': ObjectId('6b1b8b2919444847db0bed00')
  }
}
company> db.employee.find()
[
  { _id: ObjectId('6b1b8b2919444847db0becfe'), Id: 101, Name: 'raj' },
  { _id: ObjectId('6b1b8b2919444847db0becff'), Id: 102, Name: 'shree' },
  { _id: ObjectId('6b1b8b2919444847db0bed00'), Id: 103, Name: 'aditya' }
]
company> db.employee.insertMany([{Id:105,Name:"rohan",address:{city:"pune",pin:1230,state:"MH"}},{Id:106,name:"ramya",address:{city:"nanded",pin:4561,state:"MH"}}])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b1b8d6b19444847db0bed01'),
    '1': ObjectId('6b1b8d6b19444847db0bed02')
  }
}
company> db.employee.find()
[
  { _id: ObjectId('6b1b8b2919444847db0becfe'), Id: 101, Name: 'raj' },
  { _id: ObjectId('6b1b8b2919444847db0becff'), Id: 102, Name: 'shree' },
  { _id: ObjectId('6b1b8b2919444847db0bed00'), Id: 103, Name: 'aditya' },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' }
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' }
  }
]
