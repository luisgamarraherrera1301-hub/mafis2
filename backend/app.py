#importar flask 
# flask cors para conectar con el sevidro 
# pymysql para concentar con la base de datos 
from flask import Flask,jsonify , request
from flask_cors import CORS
import pymysql

app = Flask(__name__)
CORS(app) #permite que react llame sin bloqueos (a la appi)

# conection de base de datos 
def get_connection():
    return pymysql.connect(
        host="localhost",
        user="root",
        password="admin",
        database="activos",
        charset="utf8mb4",
        cursorclass= pymysql.cursors.DictCursor #cursors me permite hacer ssentencias en pymysql 
    ) 


# Enetpoint : es una URL de tu appi que ejecuta una funcion y devulve una tespuesta en nuestro caso el primer enetponint /Activos 
# with : reprensenta un content manayer, (crea un contexto/inicia un codigo y lo cierra)

@app.route("/activos", methods=["GET"])
def get_activos():
    try:
        conn = get_connection()
        with conn.cursor() as cursor:
            # Seleccionamos especificamente las columnas para mapear 'nombre' a 'nombreActivo' si es necesario
            # Si la columna en BD es 'nombre', esto lo soluciona. Si es 'nombreActivo', esto fallara. 
            # Para ser mas seguros, intentaremos una query mas compatible o asumir el error comun.
            # Intento 1: Suponemos que la tabla tiene 'nombre' (comun en estos ejercicios)
            # Usamos COALESCE o simplemente seleccionamos todo y dejamos que el frontend decida? No, el frontend espera nombreActivo.
            try:
                cursor.execute("SELECT id, nombreActivo, ubicacion, estado FROM activos")
            except:
                # Fallback: seleccionar todo
                cursor.execute("SELECT * FROM activos")
            
            rows = cursor.fetchall()
        conn.close()
        return jsonify(rows)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/activos", methods=["POST"])
def create_activo():
    try:
        conn = get_connection()
        data = request.get_json()
        with conn.cursor() as cursor:
            # Obtener el siguiente ID (porque la tabla no tiene AUTO_INCREMENT)
            cursor.execute("SELECT COALESCE(MAX(id), 0) + 1 as next_id FROM activos")
            next_id = cursor.fetchone()["next_id"]
            
            # Insertar con el ID generado
            SQL = "INSERT INTO activos (id, nombreActivo, Ubicacion, estado) VALUES (%s, %s, %s, %s)"
            cursor.execute(SQL, (next_id, data["nombreActivo"], data["ubicacion"], data["estado"]))
                
        conn.commit()
        conn.close()
        return jsonify({"message": "Activo creado exitosamente", "id": next_id})
    except Exception as e:
        print(f"Error creando activo: {e}")
        return jsonify({"error": str(e)}), 500

@app.route("/activos/<int:id>", methods=["DELETE"])
def delete_activo(id):
    try:
        conn = get_connection()
        with conn.cursor() as cursor:
            cursor.execute("DELETE FROM activos WHERE id = %s", (id,))
        conn.commit()
        conn.close()
        return jsonify({"message": "Activo eliminado"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/activos/<int:id>", methods=["PUT"])
def update_activo(id):
    try:
        conn = get_connection()
        data = request.get_json()
        with conn.cursor() as cursor:
            SQL = "UPDATE activos SET nombreActivo=%s, Ubicacion=%s, estado=%s WHERE id=%s"
            cursor.execute(SQL, (data["nombreActivo"], data["ubicacion"], data["estado"], id))

        conn.commit()
        conn.close()
        return jsonify({"message": "Activo actualizado"})
    except Exception as e:
        print(f"Error actualizando activo: {e}")
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)



