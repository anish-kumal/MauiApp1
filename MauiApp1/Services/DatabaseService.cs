using System;
using System.Collections.Generic;
using System.Text;
using SQLite;

namespace MauiApp1.Services
{
    public abstract class DatabaseService
    {
        protected readonly SQLiteAsyncConnection _db;


        protected DatabaseService()
        {
            var dbPath = Path.Combine(
                FileSystem.AppDataDirectory,
                "journal_mgmt.db3");
            Console.WriteLine(dbPath);


            _db = new SQLiteAsyncConnection(dbPath);
        }

    }

}