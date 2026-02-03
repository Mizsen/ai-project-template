import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class PostgreSQLTest {
    public static void main(String[] args) {
        // 数据库连接信息
        String url = "jdbc:postgresql://localhost:5432/test";
        String user = "root";
        String password = "12345678";
        
        System.out.println("正在连接PostgreSQL数据库...");
        
        try {
            // 加载PostgreSQL驱动
            Class.forName("org.postgresql.Driver");
            
            // 建立数据库连接
            Connection connection = DriverManager.getConnection(url, user, password);
            
            if (connection != null) {
                System.out.println("数据库连接成功！");
                connection.close();
            } else {
                System.out.println("数据库连接失败！");
            }
        } catch (ClassNotFoundException e) {
            System.out.println("PostgreSQL驱动未找到：" + e.getMessage());
        } catch (SQLException e) {
            System.out.println("数据库连接错误：" + e.getMessage());
        }
    }
}