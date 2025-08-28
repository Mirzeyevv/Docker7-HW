using System.ComponentModel.DataAnnotations;

namespace AuthApi.Models;

public class User
{
    public Guid Id { get; set; }

    [Required, MaxLength(64)]
    public string UserName { get; set; } = default!;

    [Required, EmailAddress, MaxLength(200)]
    public string Email { get; set; } = default!;

    [Required]
    public string Password { get; set; } = default!;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}