resource "aws_s3_bucket_public_access_block" "private" {
  block_public_acls = false
}
