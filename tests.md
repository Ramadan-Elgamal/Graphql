mutation CreateGoogle {
  createCompany(name: "Google", industry: "Technology", location: "USA",users: ["6a3cf1e39971706dbc1884f0"]) {
    _id
    name
    industry
    location
    users {
      _id
      name
    }
  }
}

mutation CreateMicrosoft {
  createCompany(name: "Microsoft", industry: "Technology", location: "USA",users: ["6a3cf23c9971706dbc1884f2"]) {
    _id
    name
    industry
    location
    users{
    _id
    name
  }
  }
}


mutation CreateAli {
  createUser(
    name: "Ali"
    email: "ali@example.com"
    age: 28
    companies: ["6a3cf669c1f78b3d613f939c","6a3cf686c1f78b3d613f939d"]
  ) {
    _id
    name
    email
    companies {
      name
    }
  }
}

mutation CreateRamadan {
  createUser(
    name: "Ramadan"
    email: "ramadan3example.com"
    age: 28
    companies: ["6a3cf669c1f78b3d613f939c","6a3cf686c1f78b3d613f939d"]
  ) {
    _id
    name
    email
    companies {
      name
    }
  }
}


query GetAllUsers {
  users {
    _id
    name
    email
    age
    companies {
      _id
      name
      location
    }
  }
}

query GetAllCompanies {
  companies {
    _id
    name
    industry
    users {
      _id
      name
      email
    }
  }
}

query GetOneUser {
  user(id: "6a3cf69fc1f78b3d613f939e") {
    name
    email
    companies {
      name
    }
  }
}

query GetOneCompany {
  company(id: "6a3cf669c1f78b3d613f939c") {
    name
    users {
      name
    }
  }
}

mutation UpdateAliCompanies {
  updateUser(
    id: "6a3cf69fc1f78b3d613f939e"
    age: 29
    companies: ["6a3cf669c1f78b3d613f939c"]
  ) {
    _id
    name
    age
    companies {
      name
    }
  }
}

mutation UpdateMicrosoftUsers {
  updateCompany(
    id: "6a3cf669c1f78b3d613f939c"
    users: ["6a3cf768c1f78b3d613f939f"]
  ) {
    _id
    name
    users {
      name
    }
  }
}


mutation DeleteAli {
  deleteUser(id: "6a3cf69fc1f78b3d613f939e") {
    _id
    name
  }
}

mutation DeleteGoogle {
  deleteCompany(id: "6a3cf669c1f78b3d613f939c") {
    _id
    name
  }
}

mutation DeleteAllCompanies{
  deleteAllCompanies
}

mutation DeleteAllUsers{
  deleteAllUsers
}
