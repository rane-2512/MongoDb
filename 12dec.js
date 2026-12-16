company> db.employee.find({Name:"raj"})
[ { _id: ObjectId('6b1b8b2919444847db0becfe'), Id: 101, Name: 'raj' } ]
company> db.employee.find({Id:101})
[ { _id: ObjectId('6b1b8b2919444847db0becfe'), Id: 101, Name: 'raj' } ]
company> db.employee.updateOne({Id:101},{$set:{age:22}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
company> db.employee.find({age:22})
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22
  }
]
company> db.employee.updateOne({Id:102},{$set:{age:55}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
company> db.employee.find({age:55})
[
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55
  }
]
company> db.employee.updateMany({},{$set:{salary:2000}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 5,
  modifiedCount: 5,
  upsertedCount: 0
}
company> db.employee.find({salary:2000})
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000
  }
]
company> db.employee.findOne({salary:2000})
{
  _id: ObjectId('6b1b8b2919444847db0becfe'),
  Id: 101,
  Name: 'raj',
  age: 22,
  salary: 2000
}
company> db.employee.updateOne({Name:"raj"},{$set:{idcard:{haspan:true,hasadhar:true}}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
company> db.employee.findOne({Name:"raj"})
{
  _id: ObjectId('6b1b8b2919444847db0becfe'),
  Id: 101,
  Name: 'raj',
  age: 22,
  salary: 2000,
  idcard: { haspan: true, hasadhar: true }
}
company> db.employee.find()
[
  {
    _id: ObjectId('6b1b8b2919444847db0becfe'),
    Id: 101,
    Name: 'raj',
    age: 22,
    salary: 2000,
    idcard: { haspan: true, hasadhar: true }
  },
  {
    _id: ObjectId('6b1b8b2919444847db0becff'),
    Id: 102,
    Name: 'shree',
    age: 55,
    salary: 2000
  },
  {
    _id: ObjectId('6b1b8b2919444847db0bed00'),
    Id: 103,
    Name: 'aditya',
    salary: 2000
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed01'),
    Id: 105,
    Name: 'rohan',
    address: { city: 'pune', pin: 1230, state: 'MH' },
    salary: 2000
  },
  {
    _id: ObjectId('6b1b8d6b19444847db0bed02'),
    Id: 106,
    name: 'ramya',
    address: { city: 'nanded', pin: 4561, state: 'MH' },
    salary: 2000
  }
]
company> 
