using AuthApi.Data;
using AuthApi.Dtos;
using AuthApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AuthApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController(AppDbContext db) : ControllerBase
{
    [HttpPost("signup")]
    public async Task<IActionResult> SignUp([FromBody] SignUpDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var exists = await db.Users.AnyAsync(u => u.UserName == dto.UserName || u.Email == dto.Email);
        if (exists) return Conflict(new { message = "User already exists" });

        var user = new User { UserName = dto.UserName, Email = dto.Email, Password = dto.Password };
        db.Users.Add(user);
        await db.SaveChangesAsync();


        return Ok(new { user = new { user.Id, user.UserName, user.Email } });

    }

    [HttpPost("signin")]
    public async Task<IActionResult> SignIn([FromBody] SignInDto dto)
    {
        var user = await db.Users.FirstOrDefaultAsync(u =>
            u.UserName == dto.UserNameOrEmail || u.Email == dto.UserNameOrEmail);
        if (user is null || user.Password != dto.Password)
            return Unauthorized(new { message = "Invalid credentials" });


        return Ok(new { user = new { user.Id, user.UserName, user.Email } });

    }
}