import mongoose from 'mongoose'

function describeMongoError(error) {
  const details = {
    name: error?.name,
    code: error?.code,
    message: error?.message,
  }

  if (error?.cause) {
    details.cause = {
      name: error.cause.name,
      code: error.cause.code,
      message: error.cause.message,
    }
  }

  if (error?.reason?.message) details.reason = error.reason.message
  if (error?.reason?.servers) {
    details.servers = [...error.reason.servers].map(([host, server]) => ({
      host,
      type: server.type,
      error: server.error?.message,
      errorCode: server.error?.code,
    }))
  }

  return details
}

export async function connectDatabase() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required')

  try {
    await mongoose.connect(process.env.MONGO_URI)
  } catch (error) {
    const diagnostic = describeMongoError(error)
    console.error('MongoDB connection diagnostics:', JSON.stringify(diagnostic, null, 2))
    throw error
  }

  console.log('MongoDB connected')
}
