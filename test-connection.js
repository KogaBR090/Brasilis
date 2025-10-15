require('dotenv').config();
const { MongoClient, ServerApiVersion } = require('mongodb');

// Pegar a URI do arquivo .env
const uri = process.env.MONGODB_URI;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    console.log('🔄 Conectando ao MongoDB Atlas...');
    
    // Connect the client to the server (optional starting in v4.7)
    await client.connect();
    
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    
    console.log("✅ Pinged your deployment. You successfully connected to MongoDB!");
    console.log("🎉 Conexão com MongoDB Atlas estabelecida com sucesso!\n");
    
    // Listar databases disponíveis
    const adminDb = client.db().admin();
    const databases = await adminDb.listDatabases();
    
    console.log("📚 Databases disponíveis:");
    databases.databases.forEach(db => {
      console.log(`  - ${db.name} (${(db.sizeOnDisk / 1024 / 1024).toFixed(2)} MB)`);
    });
    
  } catch (error) {
    console.error("❌ Erro ao conectar:", error.message);
    console.error("\n📋 Verifique se:");
    console.error("  1. Você substituiu <db_password> pela sua senha real no arquivo .env");
    console.error("  2. Seu IP está liberado no MongoDB Atlas (Network Access)");
    console.error("  3. As credenciais estão corretas\n");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
    console.log("\n🔒 Conexão fechada.");
  }
}

run().catch(console.dir);
