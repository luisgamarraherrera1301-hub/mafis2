
import pymysql

try:
    print("Attempting to connect to database...")
    connection = pymysql.connect(
        host="localhost",
        user="root",
        password="admin",
        database="activos",
        charset="utf8mb4",
        cursorclass=pymysql.cursors.DictCursor
    )
    print("Connection successful!")
    
    with connection.cursor() as cursor:
        print("Checking 'activos' table structure...")
        cursor.execute("DESCRIBE activos")
        result = cursor.fetchall()
        for row in result:
            print(f"Column: {row['Field']}, Type: {row['Type']}")
            
        print("\nChecking first 3 rows:")
        cursor.execute("SELECT * FROM activos LIMIT 3")
        rows = cursor.fetchall()
        print(rows)

    connection.close()

except Exception as e:
    print(f"Error: {e}")
